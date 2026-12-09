import os,re,json
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'  # src/
names=json.load(open(R+'v4/names-cn.json',encoding='utf8'))
used=set()
def cn_for(id_, kind, existing):
    if existing: return existing
    assert id_ in names[kind], ('no cn name', id_)
    used.add((kind,id_))
    return names[kind][id_]
for fn in ['03-data.js','13-data-v2.js']:
    p=R+'v4/gen/'+fn
    lines=open(p,encoding='utf8').read().split('\n')
    n=0
    for i,l in enumerate(lines):
        m=re.match(r'\s*\{id:"([^"]+)"', l)
        if not m: continue
        id_=m.group(1)
        kind='cats' if re.fullmatch(r'c\d+', id_) else 'terms'
        mz=re.search(r'zh:"([^"]*)"', l)
        if mz:
            z=cn_for(id_,kind,mz.group(1))
            l=l[:mz.start()]+'zh:'+json.dumps(z,ensure_ascii=False)+l[mz.end():]
        else:
            z=cn_for(id_,kind,'')
            # insert after en:"..."
            me=re.search(r',en:"(?:[^"\\]|\\.)*"(?=[,}])', l)
            assert me,(fn,id_)
            l=l[:me.end()]+',zh:'+json.dumps(z,ensure_ascii=False)+l[me.end():]
        # define zh4 getter right after the zh property so it is own property
        lines[i]=l; n+=1
    open(p,'w',encoding='utf8').write('\n'.join(lines))
    print(fn,'objects',n)
allk={('cats',k) for k in names['cats']}|{('terms',k) for k in names['terms']}
print('unused names', sorted(allk-used))
