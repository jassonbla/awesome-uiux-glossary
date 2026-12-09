import os,re,json,glob
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'  # src/
src=open(R+'v3/gen/i18n-dict.js',encoding='utf8').read()
dic=json.loads(src[len('const I18N='):].rstrip().rstrip(';'))
cn={}
for f in sorted(glob.glob(R+'v4/cn/*.txt')):
    if '/src_' in f: continue
    for line in open(f,encoding='utf8'):
        line=line.rstrip('\n')
        if not line.strip(): continue
        m=re.match(r'(\d+)@@(.*)$',line)
        if not m: raise SystemExit('bad '+f+' '+line[:40])
        k=int(m.group(1))
        if k in cn: raise SystemExit('dup %d in %s'%(k,f))
        cn[k]=m.group(2)
assert len(dic)==1655
missing=[i for i in range(len(dic)) if i not in cn]
assert not missing, missing[:20]
out=[e+[cn[i]] for i,e in enumerate(dic)]
open(R+'v4/gen/i18n-dict.js','w',encoding='utf8').write('const I18N='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
print('dict entries',len(out),'cn',len(cn))
