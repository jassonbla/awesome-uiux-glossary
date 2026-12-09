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

# Keep Fitts's-law formula on one line (no break inside "log₂(D/W + 1)").
for li in range(3):
    f = "MT = a + b · log₂(D/W + 1)"
    if '<span class="nowrap">' + f not in d[142][li]:
        d[142][li] = d[142][li].replace(f, '<span class="nowrap">' + f + '</span>')
# New term "Alignment" (Layout): desc + In-the-UI example, and its demo strings.
new_terms = [
  ["Alignment means elements share a small set of common edges or axes (grid lines), so the eye can read the order of the page. When edges drift apart by even a few pixels, the layout looks ragged even though nothing is technically wrong.",
   "정렬은 요소들이 적은 수의 공통된 가장자리나 축(그리드 선)을 함께 쓰는 것이다. 그래서 눈이 페이지의 질서를 읽어 낸다. 가장자리가 몇 픽셀만 어긋나도, 기술적으로 틀린 곳은 없어도 레이아웃이 들쭉날쭉해 보인다.",
   "对齐是指各个元素共用少数几条共同的边缘或轴线（网格线），这样眼睛就能读出页面的秩序。边缘哪怕只错开几个像素，即使技术上没有出错，布局看起来也会参差不齐。"],
  ["The site logo lines up with the left edge of the sidebar below it, and the icon at the right end of the header lines up with the right edge of the content. If the header has a different container width or column gap, those edges drift.",
   "사이트 로고가 아래 사이드바의 왼쪽 가장자리와 맞고, 헤더 오른쪽 끝의 아이콘이 본문의 오른쪽 가장자리와 맞는다. 헤더의 컨테이너 너비나 열 간격이 다르면 이 가장자리들이 어긋난다.",
   "网站标志与下方侧边栏的左边缘对齐，头部右端的图标与正文的右边缘对齐。如果头部的容器宽度或列间距不同，这些边缘就会错开。"],
  ["Compare the header with the page below it. Turn on the guide lines to see which edges line up.",
   "헤더와 그 아래 페이지를 비교해 보세요. 안내선을 켜면 어느 가장자리가 맞는지 보입니다.",
   "比较头部与下方的页面。打开辅助线，看看哪些边缘对齐了。"],
  ["Header and body use different grids", "헤더와 본문이 서로 다른 그리드", "头部与正文使用不同的网格"],
  ["Header and body share one grid", "헤더와 본문이 하나의 그리드를 공유", "头部与正文共用一个网格"],
  ["Show guide lines", "안내선 보기", "显示辅助线"],
  ["Logo", "로고", "标志"],
  ["Categories", "카테고리", "分类"],
]
base_new = len(d)
d += new_terms
open(p,'w',encoding='utf8').write('const I18N='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';\n')
print('new term strings at', list(range(base_new, len(d))))
