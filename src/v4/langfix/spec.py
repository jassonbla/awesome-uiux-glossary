# -*- coding: utf-8 -*-
# Specimen / decorative English text inside demos -> 3-language dictionary entries (v4 only). Idempotent.
import os,json
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'  # src/
p=R+'v4/gen/i18n-dict.js'
s=open(p,encoding='utf8').read()
d=json.loads(s[s.index('=')+1:].rstrip().rstrip(';'))
assert len(d) in (1663,), len(d)
new=[]
def add(triple):
    new.append(triple); return 1663+len(new)-1
def patch(f, old, newtmpl, triples):
    path=R+'v4/gen/'+f
    src=open(path,encoding='utf8').read()
    assert src.count(old)>=1,(f,old)
    ids=[add(t) for t in triples]
    if '%d' in newtmpl: newtmpl_=newtmpl % tuple(ids)
    else:
        newtmpl_=newtmpl
        newtmpl_=newtmpl_.replace('MARQ', str(ids[0]))
    src=src.replace(old, newtmpl_)
    open(path,'w',encoding='utf8').write(src)
patch('15-demos-c14.js','>BACKGROUND TEXT<','>${Tx(%d)}<',[['BACKGROUND TEXT','배경 텍스트','背景文字']])
patch('15-demos-c14.js','>Aurora<','>${Tx(%d)}<',[['Aurora','오로라','极光']])
patch('15-demos-c14.js','>Film Grain<','>${Tx(%d)}<',[['Film Grain','필름 그레인','胶片颗粒']])
patch('16-demos-c15.js','>Glow<','>${Tx(%d)}<',[['Glow','글로우','发光']])
patch('16-demos-c15.js','>NEON<','>${Tx(%d)}<',[['NEON','네온','霓虹']])
patch('16-demos-c15.js','>ABERRATION<','>${Tx(%d)}<',[['ABERRATION','색수차','色差']])
patch('16-demos-c15.js',"fillText('Liquid Glass bends what is behind it',","fillText(Tx(%d),",[['Liquid Glass bends what is behind it','리퀴드 글래스가 뒤의 내용을 휘게 합니다','液态玻璃让背后的内容弯曲']])
patch('16-demos-c15.js',"'line '+(i+1)+' — the quick brown fox jumps over the lazy dog'","Tx(%d,i+1)",[['Line {0} — the quick brown fox jumps over the lazy dog','{0}번째 줄 — 다람쥐 헌 쳇바퀴에 타고파','第 {0} 行 — 敏捷的棕色狐狸跳过懒狗']])
patch('18-demos-c17.js','<span>3D Tilt</span>','<span>${Tx(%d)}</span>',[['3D Tilt','3D 기울기','3D 倾斜']])
patch('19-demos-c18.js','>Scroll ↓<','>${Tx(%d)} ↓<',[['Scroll','스크롤','滚动']])
patch('20-demos-c19.js',"text='KINETIC TYPE'","text=Tx(%d)",[['KINETIC TYPE','키네틱 타이포','动态字体']])
patch('20-demos-c19.js',"phrases=['DECRYPTING SIGNAL',Tx(1407),'Design Vocabulary','LEVEL UP']","phrases=[Tx(%d),Tx(1407),Tx(%d),Tx(%d)]",
      [['DECRYPTING SIGNAL','신호 해독 중','正在解码信号'],['Design Vocabulary','디자인 용어','设计词汇'],['LEVEL UP','레벨 업','升级']])
# scramble charset: add CJK chars in CN so the shuffled glyphs match the language
patch('20-demos-c19.js',"chars='!<>-_\\\\/[]{}—=+*^?#ABCDEFGHIJ0123456789'","chars='!<>-_\\\\/[]{}—=+*^?#ABCDEFGHIJ0123456789'+(LANG==='cn'?Tx(%d):'')",[['', '', '的一是不了人我在有他这中大来上国个到说们为子和你地出道也时年得就那要下以生会自着去之过家学对可她里后小么心多天而能好都然没日于起还发成事只作当想看文无开手十用主行方又如前所本见经头面公同三已老从动两长知民样现']]),
patch('20-demos-c19.js','<span>Design Vocabulary · Motion · Layout · Typography · Accessibility ·</span><span aria-hidden="true">Design Vocabulary · Motion · Layout · Typography · Accessibility ·</span>',
      '<span>${Tx(MARQ)}</span><span aria-hidden="true">${Tx(MARQ)}</span>',
      [['Design Vocabulary · Motion · Layout · Typography · Accessibility ·','디자인 용어 · 모션 · 레이아웃 · 타이포그래피 · 접근성 ·','设计词汇 · 动效 · 布局 · 字体排印 · 无障碍 ·']]*1)
patch('20-demos-c19.js','>Design<br>Vocabulary<','>${Tx(%d)}<br>${Tx(%d)}<',[['Design','디자인','设计'],['Vocabulary','용어','词汇']])
patch('20-demos-c19.js','>STROKE<','>${Tx(%d)}<',[['STROKE','외곽선','描边']])
patch('20-demos-c19.js','>Variable<','>${Tx(%d)}<',[['Variable','가변','可变']])
patch('20-demos-c19.js','404 ERROR','404 ${Tx(%d)}',[['ERROR','오류','错误']])
patch('21-demos-c20.js','>Design<br>Vocabulary</b>','>${Tx(%d)}<br>${Tx(%d)}</b>',[['Design','디자인','设计'],['Vocabulary','용어','词汇']])
patch('21-demos-c20.js','<b style="font-size:20px">Design Vocabulary</b>','<b style="font-size:20px">${Tx(%d)}</b>',[['Design Vocabulary','디자인 용어','设计词汇']])
patch('09-demos-c7c9.js','>Display 42<','>${Tx(%d)} 42<',[['Display','디스플레이','展示']])
d+=new
open(p,'w',encoding='utf8').write('const I18N='+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';\n')
print('dict now',len(d))
for i,t in enumerate(new): print(1663+i, json.dumps(t,ensure_ascii=False)[:90])
