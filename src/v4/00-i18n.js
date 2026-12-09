// ---------- i18n runtime v4 (EN default / KO / CN) ----------
const LANG_KEY = 'uiux-glossary-lang';
const LANGS = ['en','ko','cn'];
const LI = () => LANG==='ko' ? 1 : LANG==='cn' ? 2 : 0;
let LANG = (() => { try{ const v = localStorage.getItem(LANG_KEY); return LANGS.includes(v) ? v : 'en'; }catch(e){ return 'en'; } })();
const Tx = (i, ...a) => { const e = I18N[i]; const s = e[LI()]; return a.length ? s.replace(/\{(\d+)\?([^:}]*):([^}]*)\}/g, (m,k,one,many) => +a[+k]===1 ? one : many).replace(/\{(\d+)\}/g, (m,k) => a[+k]) : s; };
const LOCALE = () => LANG==='ko' ? 'ko-KR' : LANG==='cn' ? 'zh-CN' : 'en-US';
const money = n => LANG==='ko' ? (n*10000).toLocaleString('ko-KR')+'원' : LANG==='cn' ? '¥'+(n*50).toLocaleString('zh-CN') : '$'+(n*10).toLocaleString('en-US');
const nNotes = n => LANG==='ko' ? n+'개' : LANG==='cn' ? n+' 条' : n+(n===1?' note':' notes');
const nTerms = n => LANG==='ko' ? n+'개' : LANG==='cn' ? n+' 个术语' : n+(n===1?' term':' terms');
// UI strings that live outside the demo code: key -> [en, ko]
// UI strings that live outside the demo code: key -> [en, ko, cn]
const STR = {
  title: ["UI/UX Glossary: learn by touching","UI/UX 용어 사전: 만져 보며 이해하기","UI/UX 术语词典：动手体验，理解术语"],
  skip: ["Skip to content","본문으로 건너뛰기","跳到正文"],
  brand: ["UI/UX Glossary <span>· learn by touching</span>","UI/UX 용어 사전 <span>· 만져 보며 이해하기</span>","UI/UX 术语词典 <span>· 动手体验，理解术语</span>"],
  qph: ["Search terms (English · Korean · Chinese)  /","용어 검색 (한국어 · English · 중국어)  /","搜索术语（中文 · English · Korean）  /"],
  qphShort: ["Search","검색","搜索"],
  gh: ["View on GitHub","GitHub에서 보기","在 GitHub 上查看"],
  qlabel: ["Search terms","용어 검색","搜索术语"],
  chipsl: ["Categories (mobile)","카테고리 (모바일)","类别（移动端）"],
  tocl: ["Category index","카테고리 목차","类别目录"],
  tochead: ["Categories","카테고리","类别"],
  langl: ["Language","언어","语言"],
  h1: ["To ask for what you want,<br>you first need the word for it","원하는 걸 말하려면,<br>먼저 그 단어를 알아야 한다","想开口要什么，<br>先得知道它叫什么"],
  lead: ["A glossary of the specialist terms used in UI (User Interface) and UX (User Experience) work, explained less by definition than by <b>hands-on demos</b> and <b>diagrams</b>. In most demos the left side is the bad example and the right side is the good one.","UI(User Interface, 사용자 인터페이스)·UX(User Experience, 사용자 경험) 분야에서 쓰는 전문 용어를, 정의보다 <b>직접 만져 보는 데모</b>와 <b>다이어그램</b>으로 정리했습니다. 대부분의 데모는 왼쪽이 나쁜 예, 오른쪽이 좋은 예입니다.","一部 UI（User Interface，用户界面）与 UX（User Experience，用户体验）专业术语词典，与其说是用定义，不如说是通过<b>亲手操作的演示</b>和<b>示意图</b>来讲解。大多数演示左边是坏的例子，右边是好的例子。"],
  src: ["Sources, three posts: <span class=\"mono\">@poteto</span> (Lauren) on X, “learn new words. you can only ask for what you can imagine”; <span class=\"mono\">@JaceSpidoodle</span>’s post, inspired by it, which sorts terms by field in Chinese; and <span class=\"mono\">@ethan11O1</span>’s “85 Vibe Coding terms” (visual styles, texture, animation, mouse, scroll, typography, layout, UX patterns). The term lists follow those three posts; the explanations, examples, and demos were written fresh for this page (not quotations).","출처가 된 세 게시물: <span class=\"mono\">@poteto</span>(Lauren)의 “learn new words. you can only ask for what you can imagine” 게시물과, 거기서 영감을 받아 중국어로 분야별 용어를 정리한 <span class=\"mono\">@JaceSpidoodle</span>의 게시물, 그리고 <span class=\"mono\">@ethan11O1</span>이 정리한 “85 Vibe Coding terms” 게시물(시각 스타일·질감·애니메이션·마우스·스크롤·타이포·레이아웃·UX 패턴). 용어 목록은 세 게시물을 따랐고, 설명·예시·데모는 이 문서에서 새로 썼습니다(인용 아님).","来源是三篇帖子：X 上 <span class=\"mono\">@poteto</span>（Lauren）的“learn new words. you can only ask for what you can imagine”，受其启发、用中文按领域整理术语的 <span class=\"mono\">@JaceSpidoodle</span> 的帖子，以及 <span class=\"mono\">@ethan11O1</span> 的“85 Vibe Coding terms”（视觉风格、质感、动画、鼠标、滚动、字体排印、布局、UX 模式）。术语列表遵循这三篇帖子；解释、示例和演示是为本页新写的（并非引用）。"],
  abbrh: ["Abbreviations used here","이 문서에 나오는 약어","本页用到的缩写"],
  bad: ["Bad example","나쁜 예","坏的例子"],
  good: ["Good example","좋은 예","好的例子"],
  lgp: [" Terms from Lauren’s list"," Lauren의 목록에서 온 용어"," 来自 Lauren 列表的术语"],
  lge: [" Terms from Ethan’s list"," Ethan의 목록에서 온 용어"," 来自 Ethan 列表的术语"],
  lgk: ["Keyboard: <kbd>/</kbd> to search, <kbd>Tab</kbd> to operate demos","키보드: <kbd>/</kbd> 검색, <kbd>Tab</kbd>으로 데모 조작","键盘：<kbd>/</kbd> 搜索，<kbd>Tab</kbd> 操作演示"],
  rmnote: ["Reduced motion is on, so autoplaying demos start paused (press ▶ Play to run them).","동작 줄이기 설정이 켜져 있어 자동 재생 데모는 멈춘 상태로 시작합니다(▶ 재생으로 실행).","已开启“减少动态效果”，自动播放的演示会以暂停状态开始（按 ▶ 播放 运行）。"],
  empty: ["No matching terms.","검색 결과가 없습니다.","没有匹配的术语。"],
  foot1: ["Every demo runs on CSS, JavaScript, and SVG inside this single HTML file, with no external files. Because it uses system fonts, how visible the font demos are (tabular digits, kerning, optical size) varies by operating system.","모든 데모는 외부 파일 없이 이 HTML 한 장 안의 CSS·JavaScript·SVG로 동작합니다. 시스템 글꼴을 쓰므로 운영체제마다 글꼴 데모(고정폭 숫자, 커닝, 광학 크기)의 차이 정도가 다를 수 있습니다.","所有演示都由这一个 HTML 文件内的 CSS、JavaScript 和 SVG 运行，没有外部文件。由于使用系统字体，字体类演示（等宽数字、字偶间距、光学尺寸）的明显程度会因操作系统而异。"],
  foot2: ["Numeric thresholds (a 44pt touch target, the 100 ms and 1 s response limits) are widely used guidelines and rules of thumb, not absolute rules.","숫자 기준(예: 44pt 터치 영역, 100ms·1초 응답 한계)은 널리 쓰이는 가이드라인·경험칙이며 절대 규칙이 아닙니다.","数字阈值（例如 44pt 的触摸目标、100 ms 和 1 s 的响应界限）是广泛使用的指南和经验法则，并非绝对规则。"],
  demoerr: ["Couldn’t load this demo.","데모를 불러오지 못했습니다.","无法加载此演示。"],
  demow: ["demo","데모","演示"],
  linkw: ["link","링크","链接"],
  qclear: ["Clear search","검색어 지우기","清除搜索"],
  qtry: ["Try:","이렇게 찾아 보세요:","试试："],
  totop: ["Back to top","맨 위로","回到顶部"],
  canvasw: ["animated illustration","움직이는 그림","动态示意图"],
  figw: ["diagram","도식","示意图"],
  ctlw: ["control","조작 요소","控件"],
  handlew: ["drag handle","끌기 손잡이","拖动手柄"],
  inui: ["In the UI","UI에서 보이는 예","界面中的例子"],
  alsop: ["Also on @poteto’s list","@poteto 목록에도 있음","也在 @poteto 的列表中"],
  alsoe: ["Also on @ethan11O1’s list","@ethan11O1 목록에도 있음","也在 @ethan11O1 的列表中"],
  srch: ["Sources","출처","来源"],
  srclead: ["The three posts this glossary’s term list is based on. Each link opens in a new tab.","이 용어 사전의 용어 목록이 바탕을 둔 세 게시물입니다. 각 링크는 새 탭에서 열립니다.","本术语词典的术语列表所依据的三篇帖子。每个链接都会在新标签页中打开。"],
  srcj: ["Inspired by Lauren’s idea, this post lists UI/UX terms in Chinese, sorted by field. It is the source of the Chinese terms.","Lauren의 아이디어에서 영감을 받아 UI/UX 용어를 중국어로 분야별로 정리한 게시물입니다. 중국어 용어의 출처입니다.","受 Lauren 的想法启发，这篇帖子用中文按领域整理了 UI/UX 术语，是中文术语的来源。"],
  srcp: ["lauren (@poteto): “learn new words. you can only ask for what you can imagine”. The English term-list post that the @JaceSpidoodle post quotes.","lauren(@poteto): “learn new words. you can only ask for what you can imagine”. @JaceSpidoodle 게시물이 인용한 영어 용어 목록 게시물입니다.","lauren（@poteto）：“learn new words. you can only ask for what you can imagine”。@JaceSpidoodle 的帖子所引用的英文术语列表帖子。"],
  srce: ["“85 Vibe Coding terms”: visual styles, lighting and texture, animation, mouse interactions, scrolling, typography, layout, and UX patterns.","“85 Vibe Coding terms”: 시각 스타일, 빛과 질감, 애니메이션, 마우스 인터랙션, 스크롤, 타이포그래피, 레이아웃, UX 패턴.","“85 Vibe Coding terms”：视觉风格、光影与质感、动画、鼠标交互、滚动、字体排印、布局和 UX 模式。"],
};
const S = k => STR[k][LI()];
