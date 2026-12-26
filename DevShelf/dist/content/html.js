{
const doc='<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Notes</title>\n</head>\n<body>\n  <h1>My notes</h1>\n</body>\n</html>'
const samples={
DOC:doc,
TABLE:'<table>\n<caption>Scores</caption>\n<colgroup><col span="2"></colgroup>\n<thead><tr><th scope="col">Name</th><th scope="col">Score</th></tr></thead>\n<tbody><tr><td>Jo</td><td>8</td></tr></tbody>\n<tfoot><tr><th>Total</th><td>8</td></tr></tfoot>\n</table>',
LIST:'<dl><dt>CSS</dt><dd>A style sheet language</dd></dl>',
FORM:'<form>\n  <fieldset>\n    <legend>Newsletter</legend>\n    <label for="email">Email</label>\n    <input type="email" id="email" name="email" required>\n    <button type="submit">Join</button>\n  </fieldset>\n</form>',
SELECT:'<label>City <select name="city"><optgroup label="China"><option value="bj">Beijing</option><option>Shanghai</option></optgroup></select></label>',
MAP:'<img src="sun.svg" alt="Sun" usemap="#sky"><map name="sky"><area shape="circle" coords="80,42,26" href="#sun" alt="Sun"></map>',
FIG:'<figure><img src="sun.svg" alt="Golden circle"><figcaption>Sunrise</figcaption></figure>',
RUBY:'<ruby>山<rp>(</rp><rt>shān</rt><rp>)</rp></ruby>',
DETAIL:'<details><summary>Hint</summary>Use a grid.</details>',
TYPES:'text email password number tel url date time month week datetime-local range color checkbox radio file search hidden button submit reset image'.split(' ').map(type=>'<label>'+type+' <input type="'+type+'" name="'+type+'"></label><br>').join('\n')
}
const sun='<svg xmlns="http://www.w3.org/2000/svg" width="160" height="84"><rect width="160" height="84" rx="8" fill="#6251bb"/><circle cx="80" cy="42" r="26" fill="#ffcc75"/></svg>'
let group,detail,tip
for(let [tag,en,cn,sample,x,y] of rows(`
@HTML essentials|HTML 基础|The parser builds a document tree from the source. Inspect the rendered result after changing one attribute at a time.|浏览器把源代码解析成文档树。每次只改一个属性，观察渲染结果。|Keep the structure valid.|保持结构有效。
!structure|Document structure & DOCTYPE|文档结构与 DOCTYPE|DOC|Start with the doctype to select standards mode. Keep metadata inside head and visible nodes in body.|以文档类型声明启用标准模式。元数据放在 head 中，可见节点放在 body 中。
!encoding|Character encoding|字符编码|<meta charset="utf-8"><p>你好</p>|Save the file itself as UTF-8 to avoid garbled characters.|文件本身也要以 UTF-8 保存，避免乱码。
!viewport|Viewport settings|视口设置|DOC|Match layout width to device width. Avoid disabling zoom on small screens.|布局宽度匹配设备宽度，避免在小屏幕上禁止缩放。
!seo|Metadata and SEO|元数据与搜索优化|<title>City walks</title><meta name="description" content="Three walks in Beijing"><h1>City walks</h1>|Give each page a unique title and an accurate search summary.|为每个页面撰写独一无二的标题和准确的搜索摘要。
!comments|Comments|注释|<!-- News starts here --><p>News</p>|Source notes stay readable in source, so never put secrets here.|注释可在源代码中看到，切勿存放机密。
!favicon|Favicons|网站图标|<link rel="icon" href="sun.svg">|The icon appears in tabs. Check its path from the published page.|图标显示在标签页上。在发布页面检查路径。
!inline|Block and inline elements|块级与行内元素|<div>One <span>two</span></div><div>Three</div>|Blocks normally start a new line. Inline spans follow text flow. CSS display can change both.|块元素一般另起一行，行内元素随文字流动。可用 CSS 的 display 改变行为。
!classes|Classes and IDs|类与 ID|<p class="note" id="first">One</p><p class="note">Two</p>|Use .note for a group and #first for one unique node.|用 .note 选中一组，用 #first 选中唯一节点。
!paths|File paths|文件路径|<a href="../index.html">Home</a>|Two dots go up one folder. A leading slash starts at the host root and may skip your project directory.|两个点表示上一级目录，起始斜杠从站点根目录解析，可能跳过项目目录。
!types|Input types|输入类型|TYPES|Type controls keyboards and native validation. Labels remain visible while typing.|类型决定键盘和原生验证方式，输入时标签仍然可见。
!validation|Form validation|表单验证|<form><label>Code <input required minlength="3" pattern="[A-Z]+" title="Use capitals"></label><button>Test</button></form>|Try blank, short and uppercase values. Repeat validation on the server.|测试空值、短文本和大写字母，服务器端也要验证。
!semantic|Semantic HTML|语义化 HTML|<header>Studio</header><main>Work</main><footer>Contact</footer>|Landmarks describe page regions. Use one visible main element.|地标描述页面区域，只使用一个可见的 main 元素。
!entities|Entities and symbols|实体与符号|<p>&lt;div&gt; &amp; &copy; 2026</p>|Character references display reserved characters. End them with a semicolon.|字符引用显示保留字符，结尾使用分号。
!global|Global attributes|全局属性|<p lang="zh" title="Hello" class="intro">你好</p>|Global attributes work across elements. Set lang when a passage changes language.|全局属性适用于各种元素。段落切换语言时指定 lang。
!dataset|Data attributes|数据属性|<div data-item-id="7">Notebook</div>|Read data-item-id with element.dataset.itemId. The result is a string.|用 element.dataset.itemId 读取 data-item-id，结果为字符串。
!accessibility|Accessibility|无障碍访问|<button aria-label="Close">×</button>|Native buttons support keyboards. Give icon buttons a name and test Tab and Enter.|原生按钮支持键盘。为图标按钮命名并测试 Tab 和回车键。
!connect|Connect HTML, CSS and JavaScript|连接 HTML、CSS 与 JavaScript|<link rel="stylesheet" href="style.css"><script defer src="script.js"></script><h1>Hello</h1>|A stylesheet controls presentation. A deferred script executes after parsing. Both paths start at the HTML file.|样式表控制外观，defer 脚本在解析后执行。两个路径都相对于 HTML 文件。
@Document & metadata|文档与元数据|Metadata configures the page before visible content is rendered. Look at the source for changes that do not appear in the preview.|元数据在渲染前配置页面。预览中看不到的变化可查看源码。|Keep page settings inside head.|将页面设置放在 head 内。
html|Root element that declares the primary language.|声明主要语言的根元素。|DOC
head|Groups invisible metadata and resource links.|组合不可见的元数据和资源链接。|DOC
body|Contains the visible page and interactive controls.|包含可见页面和交互控件。|DOC
title|Names a page in tabs and bookmarks.|指定标签页与书签名称。|DOC
meta|Provides machine-readable metadata such as encoding.|提供字符编码等机器可读元数据。|DOC
base|Sets the base URL for all relative links.|设置相对链接的基准地址。|<base href="./guide/"><a href="intro.html">Guide</a>
link|Declares a relationship to an external resource.|声明与外部资源的关系。|<link rel="stylesheet" href="style.css"><p>Styled page</p>
style|Embeds CSS rules in the document.|在文档内嵌入 CSS 规则。|<style>p { color: purple; }</style><p>Violet</p>
@Text & formatting|文本与格式|Meaning survives when styles are disabled. Browser styles supply the initial appearance and author CSS can override it.|关闭样式后，文本语义仍然存在。浏览器提供的初始外观可由作者样式覆盖。|Choose markup for meaning. Change appearance with CSS.|按语义选择标签，用 CSS 改变外观。
p|A paragraph with default block margins.|默认带上下外边距的段落。|<p>One thought.</p><p>Next thought.</p>|Block containers such as div close a paragraph implicitly.|div 等块容器会隐式结束段落。
br|Breaks a line within a paragraph.|在段落内换行。|<p>First line<br>Second line</p>|Avoid stacking breaks for spacing.|避免堆叠换行来设置间距。
hr|Marks a change of topic with a rule.|用分隔线标记主题变化。|Part one<hr>Part two
strong|Marks importance, usually in bold.|表示重要性，通常显示为粗体。|<strong>Save before closing.</strong>
em|Marks stress emphasis, usually in italics.|表示语气强调，通常呈斜体。|I <em>did</em> save it.
b|Draws attention to a keyword.|突出关键词。|Try the <b>starter</b> plan.
i|Offsets a technical term or alternate voice.|区分专业术语或特殊语气。|The genus <i>Rosa</i>
u|Marks an annotation like a spelling issue.|标记拼写问题等注释。|Check <u>teh</u> spelling.
s|Marks outdated text.|标记过时的文字。|<s>Closed</s> Now open
mark|Highlights a match.|高亮匹配内容。|Learn <mark>HTML</mark>
small|Identifies fine print.|表示小字说明。|<small>Updated yesterday</small>
sub|Lowers a subscript.|显示下标。|H<sub>2</sub>O
sup|Raises a superscript.|显示上标。|x<sup>2</sup>
q|Adds language-specific quotation marks.|按语言习惯添加引号。|She said <q>Hello</q>.
blockquote|Offsets a longer quotation as a block.|以独立块展示引用。|<blockquote cite="notes.html">Keep exploring.</blockquote>
cite|Names a referenced work.|标记作品名称。|<cite>My journal</cite>
abbr|Represents an abbreviation and its expansion.|标记缩写和完整形式。|<abbr title="HyperText Markup Language">HTML</abbr>
dfn|Marks a term being defined.|标记正在定义的术语。|A <dfn>loop</dfn> repeats work.
code|Displays inline code in monospace.|以等宽字体显示代码。|<code>let count = 1;</code>
pre|Preserves spaces and line breaks.|保留空格和换行。|<pre>A    B    C</pre>
kbd|Identifies keyboard input.|标记键盘输入。|Press <kbd>Ctrl</kbd>
samp|Identifies program output.|标记程序输出。|<samp>Saved.</samp>
var|Marks a variable in a formula.|标记公式中的变量。|<var>x</var> = 2
time|Pairs text with a machine-readable date.|将文字与机器可读日期配对。|<time datetime="2026-06-12">June 12</time>
data|Pairs a label with a machine-readable value.|将标签与机器可读值配对。|<data value="42">Notebook</data>
del|Marks deleted content.|标记删除内容。|<del>June</del> <ins>July</ins>
ins|Marks inserted content.|标记插入内容。|<del>June</del> <ins>July</ins>
bdi|Isolates bidirectional text.|隔离双向文本。|User <bdi>نور</bdi> 1
bdo|Overrides text direction.|覆盖文字方向。|<bdo dir="rtl">ABC</bdo>
wbr|Suggests a line break opportunity.|提供可选换行位置。|verylong<wbr>filename
ruby|Groups text with pronunciation.|组合文字和读音。|RUBY
rt|Provides a ruby annotation.|提供注音。|RUBY
rp|Supplies fallback punctuation for ruby.|为注音提供备用括号。|RUBY
@Structure & semantics|结构与语义|Landmarks help people scan a page with a screen reader. Most structural elements generate block boxes.|地标帮助屏幕阅读器用户浏览页面。大多数结构元素生成块盒。|Use headings in logical order and avoid redundant wrappers.|保持标题层次清晰，避免多余嵌套。
h1,h2,h3,h4,h5,h6|Names a section at rank #, usually in bold.|定义第 # 级标题，一般为粗体。|<TAG>Section title</TAG><p>Section content.</p>
header|Groups introductory content.|组合介绍内容。|<header><h1>Field notes</h1></header>
nav|Identifies major navigation.|标记主要导航。|<nav><a href="#start">Start</a></nav>
main|Identifies the primary page content.|标记主要内容。|<main><h1>Today</h1></main>
section|Groups related content by theme.|按主题组织内容。|<section><h2>Events</h2><p>Meetup</p></section>
article|Separates a self-contained entry.|划分可独立阅读的内容。|<article><h2>My trip</h2><p>Day 1</p></article>
aside|Identifies complementary content.|标记补充内容。|<aside>Related reading</aside>
footer|Groups closing information.|组合结尾信息。|<footer>Made by Lee</footer>
address|Marks author contact information.|标记作者联系信息。|<address>Author: Lin</address>
hgroup|Pairs a heading with subtitles.|组合标题和副标题。|<hgroup><h1>Sea</h1><p>A journal</p></hgroup>
div|Groups flow content in a generic block container.|使用通用块容器组合内容。|<div class="card">Profile</div>
span|Groups part of a line without breaking it.|将部分行内内容分组而不换行。|New <span style="color:teal">message</span>
search|Groups search or filter controls.|组合查找或筛选控件。|<search><input type="search" aria-label="Search"></search>
@Links & media|链接与媒体|Relative URLs resolve against the document base. Width and height reserve space while the asset loads.|相对地址以文档基准地址为起点。指定宽高可在资源加载前预留空间。|Check paths and provide a text alternative. Media filenames are examples, supply your own files.|检查路径并提供文字替代。媒体文件名是示例，请使用自己的文件。
a|Creates a focusable hyperlink when href is present.|带 href 时创建可聚焦链接。|<a href="#details">Read details</a><p id="details">Details</p>|Describe the destination in the link text.|用链接文字描述目的地。
img|Embeds an image and uses alt as an alternative.|嵌入图片并使用 alt 作为替代。|<img src="sun.svg" alt="Golden sun" width="160" height="84">|Use empty alt for decorative images.|装饰图片使用空 alt。
picture|Offers alternate image crops or formats.|提供不同构图或格式的图片。|<picture><source media="(min-width: 600px)" srcset="wide.svg"><img src="sun.svg" alt="Sun"></picture>
source|Offers an alternative file for media.|为媒体提供备选资源。|<video controls><source src="clip.mp4" type="video/mp4"></video>
map|Names clickable image regions.|命名一组可点击的图片区域。|MAP
area|Defines one clickable shape in a map.|定义图片映射内的形状。|MAP
figure|Groups an illustration and caption.|组合插图与说明。|FIG
figcaption|Supplies a caption inside figure.|在 figure 内提供说明。|FIG
audio|Embeds a native sound player.|嵌入原生音频播放器。|<audio controls src="audio.ogg"></audio>
video|Embeds a player with optional poster.|嵌入可带封面的视频播放器。|<video controls poster="sun.svg" src="clip.mp4"></video>
track|Attaches timed captions to media.|为媒体添加定时字幕。|<video controls><track kind="captions" src="en.vtt" srclang="en" default></video>
@Lists & tables|列表与表格|Nesting preserves relationships between items, headers and values when a screen reader reads the page aloud.|正确嵌套让屏幕阅读器朗读时仍能保留项目、标题与数据之间的关系。|Use lists for sequences and tables for related rows and columns.|序列使用列表，具有行列关系的数据使用表格。
ul|Displays a bulleted list.|显示无序列表。|<ul><li>Milk</li><li>Bread</li></ul>
ol|Displays a numbered sequence.|显示有序列表。|<ol><li>Plan</li><li>Build</li></ol>
li|Represents a list item.|表示列表项。|<ul><li>First item</li></ul>
menu|Groups a list of commands.|组合一组命令。|<menu><li><button>Copy</button></li></menu>
dl|Groups terms with descriptions.|组合术语与描述。|LIST
dt|Names a term in a description list.|标记描述列表中的术语。|LIST
dd|Explains the preceding term.|解释前面的术语。|LIST
table|Organizes data into a grid.|将数据组织成表格。|TABLE
caption|Gives a table a title.|为表格提供标题。|TABLE
colgroup|Groups columns for shared styling.|组合列以统一样式。|TABLE
col|Addresses a table column.|指定表格列。|TABLE
thead|Groups column heading rows.|组合表头行。|TABLE
tbody|Groups main data rows.|组合主体数据行。|TABLE
tfoot|Groups summary rows.|组合汇总行。|TABLE
tr|Collects cells in one row.|组合一行中的单元格。|TABLE
th|Associates a header with data cells.|将表头与数据单元格关联。|TABLE
td|Holds a data value in a row.|在行内存放数据值。|TABLE
@Forms & controls|表单与控件|Labels name controls. Successful named controls supply values on submission. Native constraints are checked first.|标签为控件命名。表单提交前会检查原生约束，然后提交符合条件的具名控件值。|Match label for to a unique id. Validate again on the server.|让 label 的 for 对应唯一的 id，服务器端再次验证。
form|Submits fields with GET by default.|默认以 GET 方式提交字段。|FORM
label|Names a field and expands its click target.|为字段命名并扩大可点击区域。|FORM
input|Creates a field that defaults to text.|创建默认为文本的字段。|FORM
button|A native button that generally submits inside forms.|原生按钮，在表单中默认通常会提交。|<button type="button">Save draft</button>|Use type="button" for actions that must not submit.|无需提交时使用 type="button"。
textarea|Accepts several lines of plain text.|接收多行纯文本。|<label>Note <textarea rows="3">Hello</textarea></label>
fieldset|Groups related form controls.|组合相关控件。|FORM
legend|Names a fieldset.|为字段组命名。|FORM
select|Lets users choose from options.|提供选项供选择。|SELECT
option|Pairs a selectable label with a value.|将选项标签与值关联。|SELECT
optgroup|Labels related options.|为一组选项添加标签。|SELECT
datalist|Suggests values without enforcing a selection.|提供建议值但不强制选择。|<input list="cities" aria-label="City"><datalist id="cities"><option value="Paris"></datalist>
output|Represents a calculation result.|表示计算结果。|<output>42</output>
progress|Shows task completion.|显示任务完成度。|<progress max="100" value="65">65%</progress>
meter|Shows a measurement in a known range.|显示范围内的测量值。|<meter min="0" max="10" value="7">7</meter>
@Interaction & embedding|交互与嵌入|Some elements work without scripts. Others expose DOM methods or inert templates for later use.|部分元素无需脚本即可工作，其他元素提供 DOM 方法或待使用的模板。|Keep a useful fallback if scripts or external resources are unavailable.|脚本或外部资源不可用时提供备用内容。
details|Creates a disclosure, initially closed.|创建默认折叠的详情区域。|DETAIL
summary|Labels a disclosure toggle.|提供可点击的详情标题。|DETAIL
dialog|Defines a dialog hidden until opened.|定义打开前隐藏的对话框。|<dialog open>Saved</dialog>|Use showModal() to manage modal focus.|使用 showModal() 管理模态焦点。
iframe|Embeds a separate document.|嵌入独立文档。|<iframe sandbox title="Greeting" srcdoc="<p>Hello</p>"></iframe>
embed|Embeds an external resource.|嵌入外部资源。|<embed src="sun.svg" type="image/svg+xml">
object|Embeds a resource with fallback content.|嵌入资源并提供备用内容。|<object data="poster.pdf">Poster unavailable</object>
canvas|Creates a blank bitmap drawing surface.|创建空白位图绘制表面。|<canvas id="art"></canvas><script>document.getElementById("art").getContext("2d").fillRect(8,8,40,40)</script>
script|Executes a script or describes data.|执行脚本或描述数据。|<p id="hi"></p><script>document.querySelector("#hi").textContent = "Hi"</script>
noscript|Provides content when scripting is disabled.|脚本禁用时提供内容。|<noscript>Enable JavaScript for the chart.</noscript>
template|Stores inert markup for cloning.|存储待克隆的标记。|<template id="card"><p>Copy</p></template>
slot|Provides a placeholder inside a shadow tree.|在影子树中定义占位符。|<template shadowrootmode="open"><slot>Fallback</slot></template>
`)){
 if(tag[0]==='@'){group=[tag.slice(1),en];detail=[cn,sample];tip=[x,y];continue}
 for(let name of tag.split(',')){
 const special=name[0]==='!', html=samples[sample]||sample.replaceAll('TAG',name)
 const empty='area base br col embed hr img input link meta source track wbr'.split(' ').includes(name)
 add('html',group,special?name.slice(1):name,special?[en,cn]:'<'+name+'>',special?[x,y]:[en.replace('#',name[1]),cn.replace('#',name[1])],html,x&&!special?[x,y]:tip,{tag:special?'':name,params:special?[]:[...new Set([...(attributes[name]||[]),...attributes['*'],'data-*','aria-*'])],syntax:special?html.split('\n')[0]:'<'+name+'>'+(empty?'':'…</'+name+'>'),level:group[0].startsWith('Interaction')?2:1,detail,assets:html.includes('.svg')?{'sun.svg':sun,'wide.svg':sun.replace('#6251bb','#107970')}:null})
 }}
}

