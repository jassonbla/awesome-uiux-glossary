# -*- coding: utf-8 -*-
# Remove English glosses / English category labels from KO and CN dictionary text (v4 only). Runs after build_dict_v4 + spec.
import os,json
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'  # src/
p=R+'v4/gen/i18n-dict.js'
s=open(p,encoding='utf8').read()
d=json.loads(s[s.index('=')+1:].rstrip().rstrip(';'))
L={'en':0,'ko':1,'cn':2}
log=[]
def rep(i, lang, a, b):
    li=L[lang]
    n=d[i][li].count(a)
    if n==0: log.append(f'MISS {i} {lang} {a}'); return
    d[i][li]=d[i][li].replace(a,b)
fixes=[
 (1104,'cn','在地址搜索中输入“S”，出现“Seoul”和“Seogwipo”','在地址搜索中输入“首”，出现“首尔”和“西归浦”'),
 (1102,'cn','输入“dark”来切换主题','输入“深色”来切换主题'),
 (937,'cn','的 bug。','的缺陷。'),
 (942,'cn','>Bug：','>缺陷：'),
 (1218,'cn','（在 canvas 上绘制的简化模拟）','（在画布上绘制的简化模拟）'),
 (1034,'cn','变成“Drag”字样的光标','变成“拖动”字样的光标'),
 (1034,'ko','‘Drag’ 글자가 되는 커서','‘드래그’ 글자가 되는 커서'),
 (967,'cn','像日式便当（bento）的隔间一样','像日式便当的隔间一样'),
]
for i,l,a,b in fixes: rep(i,l,a,b)
fixes2=[
 (792,'ko','Small caption text for legal and metadata','법적 고지와 메타데이터용 작은 캡션 텍스트'),
 (804,'ko','>VAT 포함</span>','>부가세 포함</span>'),
 (408,'cn','report.pdf','报告.pdf'),
]
for i,l,a_,b_ in fixes2: rep(i,l,a_,b_)

# Abbreviations box: keep only the full name, drop the "· explanation" asides (EN, KO, CN).
# Set as exact values so re-running is idempotent.
abbr = {
  10:  ["First, Last, Invert, Play", "First, Last, Invert, Play", "First, Last, Invert, Play"],
  11:  ["OK Lightness·Chroma·Hue", "OK Lightness·Chroma·Hue", "OK Lightness·Chroma·Hue"],
  13:  ["Right-to-Left", "Right-to-Left", "Right-to-Left"],
  953: ["Scalable Vector Graphics", "Scalable Vector Graphics", "Scalable Vector Graphics"],
  954: ["Red·Green·Blue", "Red·Green·Blue", "Red·Green·Blue"],
  955: ["Call To Action", "Call To Action", "Call To Action"],
  956: ["Floating Action Button", "Floating Action Button", "Floating Action Button"],
  957: ["Accessible Rich Internet Applications", "Accessible Rich Internet Applications", "Accessible Rich Internet Applications"],
}
for i, v in abbr.items():
    d[i] = list(v)
open(p,'w',encoding='utf8').write('const I18N='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';\n')
print('gloss fixes done; misses:',log)
print('abbreviation asides removed')
