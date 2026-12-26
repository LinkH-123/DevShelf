{
const html='<div class="box">\n  <span>A</span>\n  <span>B</span>\n  <span>C</span>\n</div>'
const base='.box { padding: 14px; background: #ede9fe; color: #36255e; }\n.box span { display: inline-block; padding: 10px; background: #7047cb; color: white; border-radius: 5px; }\n'
const targets={f:'display: flex; min-height: 100px;',g:'display: grid; min-height: 100px; gap: 6px;',b:'width: 72%;',t:'font: 18px/1.5 system-ui;',p:'height: 180px; position: relative;',a:'animation: pulse 1.8s infinite;',m:'width: 110px; height: 60px;',i:'display: flex; gap: 6px;'}
let group,detail,tip,level
for(let [prop,en,zh,s,values,sel] of rows(`
@Box model|盒模型|A box has content, padding, border and margin. The last layer remains outside the background.|盒子由内容、内边距、边框和外边距组成，外边距在背景之外。|Check box-sizing before adding width and padding.|计算宽度与内边距前先检查 box-sizing。
margin|Creates space outside the border.|设置边框外的空间。|b|0 auto;20px;0;8px 24px
padding|Creates space between content and border.|设置内容和边框之间的空间。|b|24px;0;8px 32px
width|Sets preferred horizontal size.|设置首选宽度。|b|60%;140px;fit-content;auto
height|Sets preferred vertical size.|设置首选高度。|b|100px;auto;8rem
min-width|Prevents shrinking below a limit.|限制最小宽度。|m|190px;0;80%
max-width|Caps width as the parent grows.|限制最大宽度。|b|160px;100%;none
min-height|Reserves vertical space while allowing growth.|预留高度并允许增长。|b|130px;0;8rem
max-height|Sets an upper bound on height.|限制最大高度。|b|36px;none;100px
box-sizing|Chooses whether width includes padding and border.|决定宽度是否包含内边距和边框。|b|border-box;content-box
aspect-ratio|Keeps width proportional to height.|维持宽高比例。|b|3 / 1;2 / 1;16 / 9
@Typography|排版|Font metrics change line breaks and element height. Inherited text styles pass from parents to descendants.|字体度量影响换行和元素高度，可继承的文字样式会传给后代。|Test at larger font sizes with a longer line.|放大字体并用长文本测试。
font-family|Selects the first available typeface.|选择第一个可用字体。|t|Georgia, serif;monospace;system-ui
font-size|Sets the scale of glyphs.|设置字形大小。|t|1.6rem;14px;2em
font-weight|Controls stroke thickness.|控制字重。|t|700;400;900
font-style|Requests slanted or normal text.|指定斜体或常规文字。|t|italic;normal;oblique
letter-spacing|Adjusts tracking between characters.|调整字符间距。|t|.15em;normal;-1px
word-spacing|Adds space between words.|增加单词间距。|t|12px;0;1em
line-height|Allocates height to each line box.|设置行盒高度。|t|2;1;1.5
text-align|Aligns inline content within its block.|设置块内行内内容的对齐方式。|t|center;start;end;justify
text-decoration|Adds a decorative line to text.|给文字添加装饰线。|t|underline;line-through;none
text-transform|Changes letter case visually.|改变字母显示大小写。|t|uppercase;capitalize;lowercase
white-space|Controls spaces and line wrapping.|控制空白和换行。|t|nowrap;pre-wrap;normal
@Colors & backgrounds|色彩与背景|The foreground paints text. Background layers are painted behind it, with the first image closest to the reader.|前景绘制文字，背景图层绘制在后方，第一张图最靠近读者。|Check contrast after applying transparency.|设置透明度后检查对比度。
color|Sets text color with HEX, RGB or HSL.|用 HEX、RGB 或 HSL 指定文字颜色。|t|#7135c6;rgb(10, 105, 90);hsl(350 65% 40%)
background|Sets several background layers at once.|一次设置多种背景属性。|b|linear-gradient(120deg,#b8f2e6,#bfa3ff);#ffe4b5;repeating-linear-gradient(45deg,#eee 0 6px,#ccc 6px 12px)
background-color|Paints a solid color behind content.|在内容后绘制纯色。|b|#ffdca2;transparent;hsl(195 80% 80%)
background-image|Adds an image or gradient layer.|添加图片或渐变图层。|b|radial-gradient(circle,#fed7aa,#bfdbfe);linear-gradient(teal,pink);none
background-size|Scales the background tile.|缩放背景图块。|pattern|24px 24px;60px 60px;cover
background-repeat|Controls image tiling.|控制背景平铺。|pattern|repeat-x;no-repeat;repeat
background-position|Moves the background origin.|移动背景起点。|pattern|right bottom;center;left top
opacity|Composites the entire element at reduced strength.|设置整个元素的透明度。|b|.5;1;.2
@Borders & shadows|边框和阴影|Borders participate in sizing. Outlines and shadows paint outside without pushing adjacent boxes.|边框参与尺寸计算，轮廓和阴影不挤占相邻盒子的位置。|A border needs a visible style. Preserve a clear focus outline.|边框需要可见的样式，保留清晰的焦点轮廓。
border|Combines width, style and color.|组合宽度、样式和颜色。|b|3px solid #7950de;2px dashed teal;none
border-width|Sizes an existing border.|设置已有边框的宽度。|border|6px;1px;2px 8px
border-color|Tints the edges of the box.|指定边框颜色。|border|coral;navy;transparent
border-style|Sets the line pattern.|设置边线样式。|border|dashed;solid;double;dotted
border-radius|Rounds corners of the border box.|设置边框圆角。|b|22px;0;50%;8px 26px
outline|Draws a line beyond the border.|在边框外围绘制轮廓。|b|3px solid teal;2px dotted purple;none
box-shadow|Projects one or more shadows from a box.|为盒子绘制一个或多个阴影。|b|0 8px 16px #48368555;inset 0 0 10px #373090;none
text-shadow|Adds an offset shadow to glyphs.|给文字添加偏移阴影。|t|2px 2px 3px #7855e888;0 0 8px orange;none
@Display & overflow|显示与溢出|The display mode sets the formatting context. Overflow matters when content exceeds a constrained size.|显示模式决定格式化上下文。内容超出受限尺寸时才会产生溢出。|Check whether keyboard users can still reach clipped content.|确认键盘用户仍能访问被裁剪的内容。
display|Changes the layout box an element generates.|改变元素生成的布局盒。|b|block;inline;inline-block;none;flex;grid|.box span
visibility|Hides a box while retaining its layout space.|隐藏盒子但保留布局空间。|b|hidden;visible|.box span:first-child
overflow|Handles content beyond the padding box.|处理超出内边距盒的内容。|m|auto;hidden;scroll;clip;visible
overflow-x|Controls horizontal spill.|控制水平方向溢出。|m|auto;hidden;scroll
overflow-y|Controls vertical spill.|控制垂直方向溢出。|m|auto;hidden;scroll
@Positioning|定位|Relative offsets preserve the original slot. Absolute positioning uses a containing block. Fixed usually uses the viewport. Sticky follows a scroll container.|相对定位保留原位置，绝对定位依据包含块，固定定位通常依据视口，粘性定位跟随滚动容器。|Check the nearest positioned ancestor and scrolling container.|检查最近的定位祖先和滚动容器。
position|Chooses the positioning scheme.|选择定位方式。|p|relative;absolute;fixed;sticky;static|.box span:first-child
top|Offsets a positioned element from the top.|调整定位元素顶部偏移。|p|48px;0;20%|.box span:first-child
left|Sets the left inset.|设置左侧偏移。|p|50%;8px;100px|.box span:first-child
right|Sets the right inset.|设置右侧偏移。|p|8px;50%;0|.box span:first-child
bottom|Sets the bottom inset.|设置底部偏移。|p|0;50%;10px|.box span:first-child
z-index|Orders overlapping boxes inside a stacking context.|在层叠上下文中排列重叠盒子。|p|2;-1;auto|.box span:first-child
@Flexbox|弹性布局|A flex container lays out its direct children on one main axis. Direction changes that axis. Remaining space is distributed after sizing the children.|弹性容器沿主轴排列直接子元素。方向决定主轴，子元素尺寸确定后再分配剩余空间。|Apply container alignment to the parent. Leave free space to see the difference.|对父容器设置对齐，留下可分配空间以观察差异。
justify-content|Distributes free space along the main axis.|沿主轴分配剩余空间。|f|flex-start;flex-end;center;space-between;space-around;space-evenly
align-items|Aligns items across the main axis.|沿交叉轴对齐项目。|f|center;flex-start;flex-end;stretch;baseline
align-self|Overrides cross-axis alignment for one item.|覆盖单个项目的交叉轴对齐方式。|f|center;flex-start;flex-end;stretch|.box span:first-child
align-content|Distributes rows in a wrapping container.|分配多行之间的空间。|wrap|space-between;start;center;end
flex-direction|Changes the main axis and its direction.|改变主轴和方向。|f|row;column;row-reverse;column-reverse
flex-wrap|Allows lines to wrap when space runs out.|空间不足时允许换行。|wrap|wrap;nowrap;wrap-reverse
gap|Adds gutters between adjacent items.|在相邻项目间增加间距。|f|12px;0;2rem
flex-grow|Shares positive free space by ratio.|按比例分配多余空间。|i|1;0;3|.box span:first-child
flex-shrink|Distributes negative free space.|分配负的可用空间。|wrap|0;1;3|.box span:first-child
flex-basis|Sets the initial main size before flexing.|设置伸缩前的初始主轴尺寸。|i|50%;auto;80px|.box span:first-child
flex|Combines growth, shrinkage and basis.|组合放大、缩小和基准尺寸。|i|1 1 0;0 0 70%;auto|.box span:first-child
order|Changes visual order without changing DOM order.|改变视觉顺序而不改变 DOM 顺序。|i|1;0;-1|.box span:first-child
@Grid|网格布局|Grid tracks size rows and columns together. An fr unit receives a share of leftover space after fixed sizes and gaps.|网格同时划分行和列。扣除固定尺寸和间距后，fr 单位按比例分配剩余空间。|Use minmax(0,1fr) when long content would force a track too wide.|长内容撑宽轨道时使用 minmax(0,1fr)。
grid-template-columns|Defines column tracks and responsive repetitions.|定义列轨道和响应式重复规则。|g|repeat(3, 1fr);1fr 2fr;repeat(auto-fit, minmax(90px,1fr))
grid-template-rows|Defines row tracks.|定义行轨道。|g|60px 45px;1fr 2fr;auto
grid-template-areas|Names rectangular regions for placement.|为矩形区域命名。|areas|"head head" "a b";"a head b"
grid-column|Spans or positions an item across columns.|设置项目的列跨度或位置。|grid|1 / -1;span 2;auto|.box span:first-child
grid-row|Spans or positions an item across rows.|设置项目的行跨度或位置。|grid|span 2;2;auto|.box span:first-child
grid-auto-flow|Places items without fixed locations.|自动放置未指定位置的项目。|g|column;row;dense
place-items|Aligns each item on both grid axes.|在网格两个轴上对齐每个项目。|grid|center;end;stretch
row-gap|Spaces grid rows.|设置行间距。|g|20px;0;8px
column-gap|Spaces grid columns.|设置列间距。|grid|20px;0;8px
@Motion & effects|动效与滤镜|Transforms change the painted result without reflow. Transitions interpolate a state change. Keyframes can run independently.|变换改变绘制结果而不触发重排。过渡在状态变化间插值，关键帧动画可以独立播放。|Test hover and focus. Respect reduced-motion preferences.|测试悬停和焦点，并尊重减少动态效果的设置。
transform|Rotates, scales, translates or skews the box.|旋转、缩放、移动或倾斜盒子。|b|rotate(8deg);scale(.75);translateX(30px);skew(12deg)
transform-origin|Moves the pivot point.|移动变换中心。|pivot|left top;center;right bottom
filter|Applies a visual effect after painting.|绘制后应用视觉效果。|b|blur(2px);grayscale(1);brightness(.8);none
transition|Animates a property change on hover.|悬停时平滑改变属性。|hover|transform .5s ease;all 1s linear;none
transition-duration|Sets how long interpolation takes.|设置过渡时长。|hover|1s;150ms;0s
transition-delay|Waits before interpolation starts.|设置过渡前的等待时间。|hover|.5s;0s;1s
transition-timing-function|Shapes the speed curve.|指定速度曲线。|hover|ease-in;linear;ease-out;steps(4)
animation|Plays named keyframes over time.|按时间播放命名关键帧。|a|pulse 2s infinite;pulse .8s 2;none
animation-duration|Sets time for one cycle.|设置一个周期的时长。|a|3s;.5s;1s
animation-delay|Offsets playback from its start.|设置播放延迟。|a|1s;0s;-1s
animation-iteration-count|Sets a finite or endless repeat count.|设置重复次数。|a|2;infinite;1
animation-direction|Changes how cycles travel.|改变每轮播放方向。|a|alternate;normal;reverse
animation-timing-function|Controls interpolation between keyframes.|控制关键帧之间的插值。|a|linear;ease-in-out;steps(3)
animation-play-state|Pauses or resumes the effect.|暂停或继续动画。|a|paused;running
`)){
 if(prop[0]==='@'){group=[prop.slice(1),en];detail=[zh,s];tip=[values,sel];level=['Grid','Motion & effects','Positioning','Flexbox'].includes(group[0])?2:1;continue}
 const vals=values.split(';'),selector=sel||'.box'
 let before=base+'.box { '+(targets[s]||({pattern:'background: radial-gradient(#aba0ee 25%, transparent 27%) 0 0/32px 32px no-repeat;',border:'border: 4px solid teal;',wrap:'display:flex; width:185px; height:150px; flex-wrap:wrap;',grid:'display:grid; grid-template-columns:repeat(2,1fr); gap:6px; min-height:120px;',areas:'display:grid; gap:8px;',pivot:'transform:rotate(8deg);',hover:'transition:transform .7s; width: 70%;'})[s])+' }\n'
 before+=({a:'@keyframes pulse { 60% { transform: translateY(30px); background: coral; } }',hover:'.box:hover { transform: translateX(40px); }',areas:'.box span:first-child { grid-area: head; } .box span:nth-child(2) {grid-area:a} .box span:last-child {grid-area:b}',p:'.box span:first-child {position:absolute; '+(['right','bottom'].includes(prop)?'':'left:24px; top:20px;')+'background: teal;}',wrap:'.box span { flex-basis: 56%; }'+(prop==='flex-shrink'?'.box { flex-wrap:nowrap; }':'')})[s]||''
 const css=before+'\n\n'+selector+' {\n  '+prop+': '+vals[0]+';\n}'
 add('css',group,prop,prop,[en,zh],{css,html:s==='t'?'<p class="box">A good line of text makes a page easier to read. Try changing the value.</p>':s==='m'?'<div class="box">A_long_word_that_overflows and several more words for a second line.</div>':html},tip,{level,detail,params:vals,syntax:prop+': '+vals[0]+';',selector})
}
for(let [id,en,cn,d,z,rule,adv,cnAdv] of rows(`
selectors|Selectors & combinators|选择器与组合器|Match a class, an ID or elements by their relationship.|按类、ID 或元素关系匹配。|#demo > span + span { background: teal; }|The plus matches the next sibling. A space matches any descendant.|加号选择相邻兄弟，空格选择后代。
specificity|Specificity|优先级|Within a cascade layer an ID outweighs classes and types for equal importance.|在相同层和重要性下，ID 比类和类型选择器权重高。|#demo span { color: yellow; } .box span { color: pink; }|Equal specificity falls back to source order.|优先级相同时，靠后的规则生效。
states|Hover, focus and active|悬停、焦点与激活|Pseudo-classes match temporary interaction states.|伪类匹配暂时的交互状态。|.box:hover { background: pink; } .box:focus { outline: 4px solid teal; } .box:active { opacity: .5; }|Tab into the example and hold a mouse button.|用 Tab 聚焦示例，再按住鼠标键。
pseudo|Pseudo-elements|伪元素|Style a virtual part of a box or selected text.|设置虚拟部分或选中文字的样式。|.box::before { content: "Start "; } .box::after { content: " End"; } ::selection { background: coral; }|Avoid putting essential content in generated text.|不要将重要内容放进生成文本中。
media|Media queries|媒体查询|Apply a rule when a viewport condition matches.|视口满足条件时应用规则。|@media (max-width: 480px) { .box { display: grid; gap: 8px; } }|Resize across 480px. Start with usable base styles.|将宽度调到 480px 两侧，先写可用的基础样式。
container|Container queries|容器查询|Respond to the size of a named or nearest eligible container.|响应最近可查询容器或指定容器的尺寸。|.box { container-type: inline-size; } @container (min-width: 260px) { .box span { background: teal; } }|Style a descendant rather than the queried container itself.|设置后代样式，避免修改被查询的容器本身。
units|CSS units|CSS 单位|Use px for CSS pixels, % for a reference size, em and rem for font-relative sizes, vh and vw for viewport fractions, fr for grid shares.|px 表示 CSS 像素，% 依赖参考值，em 和 rem 相对字号，vh 和 vw 相对视口，fr 表示网格份额。|.box { width: 75%; min-height: 30vh; padding: 1rem; font-size: 1.2em; }|A percentage depends on the property. Test the containing block.|百分比的基准因属性而异，检查包含块。
variables|Custom properties|自定义属性|Declare a reusable value and read it through var().|声明可复用的值，通过 var() 读取。|:root { --ink: teal; } .box span { background: var(--ink, purple); }|The second argument is a fallback for missing or invalid custom properties.|第二个参数用于自定义属性缺失或无效时回退。
functions|calc(), min(), max(), clamp()|数学函数|Combine lengths and bound fluid values.|组合长度，为流动值设定范围。|.box { width: min(80%, 520px); margin: max(4px, 2vw); font-size: clamp(14px, 4vw, 30px); padding: calc(1rem + 4px); }|Leave spaces around plus and minus in calc().|calc() 的加减号两侧要留空格。
layers|Cascade layers|层叠层|Declare the precedence of groups of rules.|声明各组规则的优先顺序。|@layer base, app; @layer app { .box { outline: 3px solid teal; } } @layer base { #demo { outline: 3px solid red; } }|Normal unlayered declarations outrank layered ones of the same origin.|同来源普通声明中，未分层规则优先于分层规则。
inheritance|Inheritance|继承|Inherited values flow from parent to child when no declaration intervenes.|没有其他声明时，可继承值由父元素传给子元素。|.box { color: purple; } .box span { background: white; color: inherit; }|Borders do not inherit automatically. Text color does.|边框不会自动继承，文字颜色会。
stacking|Stacking contexts|层叠上下文|A child’s z-index competes inside its local stacking context.|子元素的 z-index 在自己的层叠上下文中比较。|.box { isolation: isolate; } .box span:first-child { position: relative; left: 20px; z-index: 1; background: teal; }|Check transforms and opacity on ancestors when a large z-index fails.|很大的 z-index 仍无效时检查祖先的变换和透明度。
`)){
 add('css',['Rules & techniques','规则与技巧'],id,[en,cn],[d,z],{html:html.replace('class="box"','class="box" id="demo" tabindex="0"'),css:base+'\n'+rule.replaceAll('} ','}\n')},[adv,cnAdv],{syntax:rule,detail:[adv,cnAdv],level:['layers','stacking','container'].includes(id)?3:2})
}
}

