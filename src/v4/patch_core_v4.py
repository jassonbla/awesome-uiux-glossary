import os,json
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'  # src/
p=R+'v4/gen/04-core.js'
s=open(p,encoding='utf8').read()
a='<div class="demo-bar"><span class="lbl"${Tx(184)}"hint"></span></div>'
b='<div class="demo-bar"><span class="hint"></span></div>'
if a in s: s=s.replace(a,b)
assert b in s
open(p,'w',encoding='utf8').write(s)
# abbreviation expansions that were literal English in v3 -> dictionary entries (3 languages)
p=R+'v4/gen/i18n-dict.js'
s=open(p,encoding='utf8').read()
dic=json.loads(s[len('const I18N='):].rstrip().rstrip(';'))
assert len(dic)==1655, len(dic)
base=1655
add=[
 ["Application Programming Interface","애플리케이션 프로그래밍 인터페이스","应用程序编程接口"],
 ["Cascading Style Sheets","계단식 스타일 시트","层叠样式表"],
 ["HyperText Markup Language","하이퍼텍스트 마크업 언어","超文本标记语言"],
 ["JavaScript","자바스크립트","JavaScript 脚本语言"],
 ["Document Object Model","문서 객체 모델","文档对象模型"],
 ["HyperText Transfer Protocol","하이퍼텍스트 전송 프로토콜","超文本传输协议"],
 ["Human Interface Guidelines (Apple)","Apple 휴먼 인터페이스 가이드라인","Apple 人机界面指南"],
 ["point(Apple) / density-independent pixel(Android) / CSS pixel","포인트(Apple) / 밀도 독립 픽셀(Android) / CSS 픽셀","点（Apple）/ 密度无关像素（Android）/ CSS 像素"],
]
dic+=add
fix={
0:("사용자 인터페이스","用户界面"),1:("사용자 경험","用户体验"),2:("인간-컴퓨터 상호작용","人机交互"),
3:("정보 구조","信息架构"),4:("인공지능","人工智能"),5:("초당 프레임 수","每秒帧数"),
6:("유한 상태 기계","有限状态机"),7:("무충돌 복제 데이터 타입","无冲突复制数据类型"),
8:("마지막 쓰기 우선","最后写入者获胜"),9:("웹 콘텐츠 접근성 지침","网页内容无障碍指南"),
10:("레이아웃 전환 애니메이션 기법","布局过渡动画技术"),11:("지각적으로 균일한 색 공간","感知均匀的色彩空间"),
12:("색상·채도·명도","色相·饱和度·明度"),13:("오른쪽에서 왼쪽으로 쓰는 문자","从右向左书写的文字"),
14:("이동 시간 / 난이도 지수 (피츠의 법칙)","移动时间 / 难度指数（菲茨定律）"),
15:("접근 제어 목록","访问控制列表"),16:("데이터베이스","数据库"),
953:("확대해도 깨지지 않는 벡터 그래픽","任意尺寸都保持清晰的矢量图形"),
954:("빛의 삼원색","光的三原色"),955:("행동 유도 버튼","引导下一步操作的按钮"),
956:("떠 있는 주요 행동 버튼","悬浮的主要操作按钮"),957:("보조 기술용 속성 모음","为辅助技术设计的一组属性"),
958:("3차원","三维"),
}
for i,(k,c) in fix.items():
    dic[i][1]=k; dic[i][2]=c
open(p,'w',encoding='utf8').write('const I18N='+json.dumps(dic,ensure_ascii=False,separators=(',',':'))+';\n')
p=R+'v4/gen/03-data.js'
d=open(p,encoding='utf8').read()
names=["API","CSS","HTML","JS","DOM","HTTP","HIG","pt / dp / px"]
for k,(n,e) in enumerate(zip(names,[a[0] for a in add])):
    old=json.dumps(n)+','+json.dumps(e)
    assert d.count(old)==1,(n,d.count(old))
    d=d.replace(old, json.dumps(n)+',()=>Tx(%d)'%(base+k))
open(p,'w',encoding='utf8').write(d)
print('core patched')
