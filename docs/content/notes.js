// Shared syntax vocabulary and topic-specific experiments. Code samples stay untranslated.
const vocabulary=Object.fromEntries(rows(`
flex-start|Pack items at the start of the main axis.|将项目靠拢主轴起点。
flex-end|Pack items at the end of the main axis.|将项目靠拢主轴终点。
center|Place the group halfway through the available space.|将项目组放在剩余空间的中间。
space-between|Put equal space between items, with no added outer space.|项目之间等距，两端没有额外空间。
space-around|Each item gets equal space on both sides. The outside gaps are half the interior gaps.|每项两边留出等量空间，外侧间距是内部间距的一半。
space-evenly|All gaps, including the outer ones, have the same width.|所有间距相等，包括两端。
flex|Use a one-dimensional flexible formatting context.|使用一维弹性布局上下文。
grid|Use tracks to arrange rows and columns.|用轨道排列行和列。
auto|Let the browser resolve a value from the layout context.|让浏览器根据布局上下文决定取值。
none|Disable this effect or generated box where supported.|关闭相应效果或取消生成盒子。
inherit|Take the computed value from the parent.|使用父元素的计算值。
repeat|Repeat a grid track pattern or background tile.|重复网格轨道模式或背景图块。
minmax|Give a grid track a lower and upper size bound.|为网格轨道设置尺寸上下限。
class|A reusable selector hook on an HTML element.|可用于选择多个元素的类名。
name|Key used to submit a field’s value.|提交字段值时使用的键名。
type|Selects the kind of control or resource.|指定控件或资源类型。
required|Boolean attribute that requires a value before submission.|提交前要求填写值的布尔属性。
for|Links a label to a control by ID.|用 ID 将标签和控件关联。
value|The initial or submitted field value.|字段的初始值或提交值。
lang|Language tag used by browsers and assistive tools.|浏览器和辅助工具使用的语言标记。
charset|Declares character encoding.|声明字符编码。
content|The value associated with this metadata key.|元数据键所对应的值。
rel|Describes the relationship to a linked resource.|说明链接资源与当前文档的关系。
role|Specifies an accessibility role.|指定无障碍角色。
aria-label|Provides an accessible name for the element.|为元素提供无障碍名称。
tabindex|Controls whether and how an element receives focus.|控制元素如何获得焦点。
defer|Delay running a classic external script until parsing finishes.|将外部经典脚本的执行推迟到解析完成后。
hidden|Hide content that is currently irrelevant.|隐藏当前无关的内容。
controls|Request the browser’s media playback controls.|显示浏览器媒体控件。
const|Declare an immutable binding.|声明不可重新赋值的绑定。
out|Call the sample helper to append output to the result area.|调用示例辅助函数，向结果区域追加内容。
String|Convert a value to its text representation.|将值转换成字符串。
Number|Convert a value into a number.|将值转换成数字。
Math|Built-in collection of numerical functions.|内置数学函数集合。
typeof|Return the type label for a value.|返回值的类型名称。
this|The receiver for this call or the surrounding lexical receiver.|本次调用的接收者，或词法环境绑定的接收者。
constructor|Initialize a newly created instance.|初始化新建实例。
switch|Choose a case by strict comparison.|使用严格比较选择分支。
case|Label one possible matching branch.|标记一种可能匹配的分支。
break|Leave the current loop or switch.|退出当前循环或 switch。
while|Repeat as long as the condition is truthy.|条件为真值时重复执行。
else|Run the alternative branch.|执行备用分支。
map|Transform each array element into a new array entry.|将各项映射到新数组中。
filter|Keep only elements that pass a test.|仅保留通过测试的项目。
forEach|Call a function once for each item.|为每个项目调用一次函数。
includes|Test whether the specified value occurs.|检查是否包含指定值。
trim|Remove leading and trailing whitespace.|去除首尾空白字符。
toLowerCase|Return a lowercase string.|返回小写字符串。
target|The node where an event originated.|事件的原始目标节点。
onclick|Handler invoked when this control is activated.|激活控件时运行的处理函数。
oninput|Handler invoked as the user edits the field.|用户编辑字段时调用的函数。
preventDefault|Cancel the browser’s default action when allowed.|在允许时取消浏览器默认行为。
toggle|Add the class if absent, otherwise remove it.|不存在时添加类，已存在时移除类。
createElement|Construct a detached element by tag name.|按标签名创建尚未插入的元素。
append|Insert content after existing children.|在已有子节点后插入内容。
remove|Detach this element or remove a class from a list.|移除元素或从列表中移除类。
setInterval|Schedule a repeated callback with a delay in milliseconds.|按毫秒间隔重复安排回调。
setTimeout|Schedule a callback once after a minimum delay.|在指定的最短延迟后安排一次回调。
clearInterval|Cancel a repeating timer using its identifier.|按标识符取消重复定时器。
JSON|Built-in JSON conversion methods.|内置 JSON 转换方法。
parse|Decode JSON text into a value.|将 JSON 文本解析成值。
stringify|Encode a value as JSON text.|把值编码为 JSON 文本。
setItem|Store a string under a key.|在指定键下保存字符串。
getItem|Read a stored string or null if missing.|读取已存字符串，缺失时返回 null。
then|Register a handler for fulfillment and return a new promise.|注册兑现处理函数并返回新的 Promise。
catch|Handle a thrown error or rejected promise.|处理抛出的异常或被拒绝的 Promise。
try|Begin a protected block that may throw.|开始可能抛出异常的受保护代码块。
throw|Raise an exception.|抛出异常。
import|Read bindings exported by another module.|从其他模块导入绑定。
from|Identify a module specifier.|标明模块来源。
init|Start tracking the current working directory.|为当前工作目录初始化仓库。
add|Stage selected files for the next commit.|暂存选中的文件。
commit|Record the staged snapshot.|记录暂存快照。
status|List staged, modified and untracked files.|列出暂存、修改和未跟踪文件。
origin|Conventional local name for a remote repository.|常用的远程仓库别名。
main|Common default branch name. Replace it if your branch differs.|常用默认分支名，按实际分支替换。
push|Send commits to the remote branch.|将提交推送到远程分支。
pull|Fetch remote work and integrate it locally.|获取远程修改并整合到本地。
switch|Move to another branch, optionally creating it.|切换分支，可同时创建分支。
merge|Integrate a branch into the current one.|将分支整合到当前分支。
`).map(([key,en,cn])=>[key,[en,cn]]))
const notes=Object.fromEntries(rows(`
css/justify-content|In a 300px row with three 40px items, 180px is free. With space-between, two gaps each get 90px. With space-evenly, four gaps each get 45px. Switch to a column and watch the axis change.|在 300px 宽的行中，三个项目各占 40px，剩余 180px。space-between 将它分给两个间隔，各 90px。space-evenly 则分给四个间隔，各 45px。改为列方向再观察主轴。
css/align-items|Try aligning an icon with two lines of text. In a row, center aligns their centers vertically. Baseline aligns the text baselines. An explicit item height can prevent stretch from having any effect.|试着对齐图标和两行文字。行方向的 center 会将两者垂直居中，baseline 对齐文字基线。显式高度可能让 stretch 看起来没有效果。
css/grid-template-columns|For a responsive gallery, auto-fit collapses unused tracks. minmax(90px,1fr) keeps each occupied track at least 90px wide while letting it share leftover room. Resize until one card moves down.|响应式图库中，auto-fit 会折叠空轨道。minmax(90px,1fr) 让已占用轨道至少宽 90px，并分享剩余空间。缩小预览直到卡片换行。
css/box-sizing|A 200px box with 20px padding on both sides and a 2px border measures 244px with content-box. With border-box, its outer width stays 200px and the content shrinks to 156px.|一个宽 200px、两侧各有 20px 内边距和 2px 边框的盒子，在 content-box 下总宽为 244px。改用 border-box 后总宽为 200px，内容宽度缩至 156px。
css/margin|To center a block, constrain its width and set both inline margins to auto. In normal horizontal flow the browser divides unused space equally. A block that already fills the parent has no extra space to divide.|要居中一个块，先限制宽度，再将行内方向两侧外边距设为 auto。正常水平流中浏览器会平分剩余空间。若块已占满父级则没有空间可分。
css/media|Start with one column. Add a minimum-width query when the content becomes crowded or too spread out. Choose the breakpoint from your layout, then test widths just above and below it.|从单列开始。内容过密或过疏时再增加最小宽度查询。按布局选择断点，在断点两侧分别测试。
css/transition|A transition needs a changed value. Hover over the box to change transform. Put transition on the resting selector so leaving the box also animates.|过渡需要起止值。悬停时改变 transform，把 transition 放在常态选择器上，移开时也会平滑返回。
html/structure|Open the HTML file alone. Only the heading appears in the body. Change title and reload a standalone tab to see the label change. Move the heading below another heading and compare reading order.|单独打开 HTML 文件，正文中只显示标题。修改 title 并刷新独立标签页，观察标签名称。把标题放在另一个标题后，比较阅读顺序。
html/a|Use a fragment such as #details to jump to a matching ID in the same page. Use a relative URL for another file. A button is appropriate for an action that changes the current view without navigation.|用 #details 这样的片段跳转到本页对应 ID。其他文件使用相对地址。修改当前视图而无需导航时可选择按钮。
html/form|Try submitting an empty field and an incomplete address. The browser checks required and type before firing submit. A successful form sends the name as its key. This preview cancels actual submission.|尝试空值和不完整的邮箱地址。浏览器在触发 submit 前检查 required 和 type。表单用 name 作为提交键。预览会取消实际提交。
html/img|A meaningful alt describes what the image contributes in context. Width and height let the browser reserve space. Change the filename to a missing one, then verify that the surrounding sentence still makes sense.|有意义的 alt 说明图片在上下文中的作用。宽高可提前预留空间。把文件名改为不存在的图片，再确认上下文仍能读懂。
html/button|Activate this button with Enter or Space. A button of type button has no built-in submission action, so a script normally attaches a click handler. Try putting a submit button in the form example.|用回车或空格激活按钮。类型为 button 的按钮不会默认提交，通常由脚本绑定点击处理函数。试着在表单示例中放入提交按钮。
js/dom|The ID lookup returns the heading object. Its style property exposes inline declarations. Assigning red updates the color immediately. Change the ID to a missing one and see why checking for null matters.|按 ID 找到标题对象，其 style 属性提供行内样式。赋值 red 后文字立即变色。换成不存在的 ID，观察为什么要检查 null。
js/events|Registration happens once when the script loads. The callback waits until the user clicks, so multiple clicks produce multiple output lines. Move the output outside the callback to compare timing.|脚本加载时只注册一次。回调会等待点击，多次点击就会产生多行输出。将输出移到回调之外，比较执行时机。
js/fetch|A request for data has two asynchronous steps. First inspect headers and status, then decode the body. This example uses a data URL. Replace the JSON with malformed text to exercise the rejection path.|读取数据包含两个异步步骤，先检查响应头和状态，再解析响应体。此处使用数据地址，换成损坏的 JSON 可练习错误处理。
js/variables|Three items at four units each produce 12. Reassigning count changes the next calculation. The price is constant, so attempting to reassign it throws a TypeError.|三个单价为四的物品合计为十二。给 count 重新赋值会改变下次计算。price 是常量，重新赋值会抛出 TypeError。
js/functions|A function declaration stores the behavior. The call supplies Jo as the argument for name. The return value becomes the argument to out. Try a second call with a different name.|函数声明定义行为，调用时将 Jo 传给形参 name。返回结果成为 out 的实参。再用不同名字调用一次。
`).map(([id,en,cn])=>[id,[en,cn]]))

