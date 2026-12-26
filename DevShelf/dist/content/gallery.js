{
const theme=`* { box-sizing: border-box; }
body { margin: 0; min-height: 100vh; display:grid; place-items:center; padding:20px; color:#212138; background:#f3f3fa; font:15px/1.5 system-ui; }
main { width:min(100%,420px); padding:22px; background:white; border-radius:15px; box-shadow:0 8px 22px #24204e10; }
h1,h2,h3,p { margin:0 0 12px; }
p { color:#61647c; }
button, input, select, a { font:inherit; border-radius:7px; padding:9px 14px; border:1px solid #dddde8; }
button, a { display:inline-block; cursor:pointer; background:#6948d9; color:white; border:0; text-decoration:none; }
button:hover, a:hover { filter:brightness(.87); }
input { max-width:100%; accent-color:#6948d9; }
label, form { display:grid; gap:8px; }
nav, .row { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
.grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(85px,1fr)); gap:10px; }
article { padding:15px; border-radius:10px; background:#eeebff; }
.active { background:#181533; }
[hidden] { display:none!important; }
`
const art=n=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 165"><rect width="320" height="165" fill="'+['#c3baff','#8ad8d4','#f6b996'][n]+'"/><circle cx="'+(84+n*65)+'" cy="61" r="29" fill="#fff1ba"/><path d="M0 110Q86 40 160 119T320 91V165H0" fill="#262350" opacity=".65"/><path d="M0 150Q136 170 220 99T320 120V165H0" fill="#383768"/></svg>')
const navBar='<nav><button class="active">Home</button><button>Work</button><button>About</button></nav><h2 id="view">Home</h2>'
const tabCode=`document.querySelectorAll("nav button").forEach(button => {
  button.onclick = () => {
    document.querySelector(".active").classList.remove("active");
    button.classList.add("active");
    document.querySelector("#view").textContent = button.textContent;
  };
});`
const store={}
const make=(id,en,cn,html,css,js,d,z,lesson=false)=>{
 const source={html:'<main>\n'+html.replaceAll('><','>\n<')+'\n</main>',css:theme+css,js}
 const title=[en,cn],desc=[d,z]
 const item={id,path:'components/'+id,title,desc,...source}
 gallery.push(item);store[id]=item
 if(lesson)add('js',['Practical examples','实战示例'],id,title,desc,source,[js?'Check that every selector matches an existing node before binding the event.':'Test with a keyboard too.','绑定事件前确认每个选择器都能找到节点，并测试键盘操作。'],{level:2,detail:[d+' Follow the event from its HTML control to the changed text, attribute or CSS class.',z+' 从 HTML 控件触发的事件开始，追踪文字、属性或 CSS 类的变化。']})
}
make('button','Buttons','按钮','<div class="row"><button>Save</button><button class="secondary">Cancel</button></div><output></output>','.secondary { background:#ebe7ff; color:#5536b5; }','document.querySelectorAll("button").forEach(b => b.onclick = () => document.querySelector("output").textContent = b.textContent);','A shared button rule sets spacing. A class changes the secondary action.','共用按钮规则设置间距，单独的类改变次要操作外观。')
make('navbar','Interactive navigation bar','交互导航栏',navBar,'nav { margin-bottom:20px; }',tabCode,'A click moves the active class and updates the view heading.','点击时移动激活类，并更新视图标题。',true)
make('sidebar','Sidebars','侧边栏',navBar,'main { display:flex; gap:22px; } nav { display:grid; }',tabCode,'A flex parent places vertical navigation beside the selected view.','弹性父容器将垂直导航与选中内容并排。')
make('card','Cards','卡片','<img src="'+art(1)+'" alt="Coast"><h2>Ocean trail</h2><p>3.2 km · Easy</p><button>Save trail</button>','img { width:100%; border-radius:8px; }','document.querySelector("button").onclick = e => e.target.textContent = "Saved";','The image fills the card width. A button updates its own label.','图片填满卡片宽度，按钮更新自己的标签。')
make('search','Live search','实时搜索','<input type="search" placeholder="Filter fruit" aria-label="Filter"><ul><li>Apple</li><li>Orange</li><li>Pear</li></ul>','input { width:100%; }',`document.querySelector("input").oninput = event => {
  const query = event.target.value.trim().toLowerCase();
  document.querySelectorAll("li").forEach(item => {
    item.hidden = !item.textContent.toLowerCase().includes(query);
  });
};`,'An input event filters list items by setting their hidden attribute.','输入事件通过设置 hidden 属性筛选列表项。',true)
const submit='document.querySelector("form").onsubmit = e => {\n  e.preventDefault();\n  document.querySelector("output").textContent = "Valid input · demo only";\n};'
for(const [id,en,cn] of [['validation','Form validation','表单验证'],['login','Login form','登录表单'],['register','Registration form','注册表单']])make(id,en,cn,'<form><h2>'+en+'</h2>'+(id==='register'?'<label>Name<input required></label>':'')+'<label>Email<input type="email" required></label>'+(id!=='validation'?'<label>Practice password<input type="password" autocomplete="off" required minlength="8"></label>':'')+'<button>Check fields</button><output></output></form>','input:invalid:not(:focus) { border-color:#c77165; }',submit,'The browser checks required fields before the submit event. This practice form sends no data.','浏览器在提交事件前检查必填字段。练习表单不会发送数据。',id==='validation')
make('dropdown','Dropdown menu','下拉菜单','<button aria-expanded="false">Topics ▾</button><ul hidden><li>Design</li><li>Code</li></ul>','ul { background:#eeebff; padding:18px 36px; }',`const menu = document.querySelector("ul");
document.querySelector("button").onclick = e => {
  menu.hidden = !menu.hidden;
  e.target.setAttribute("aria-expanded", String(!menu.hidden));
};`,'Clicking changes visibility and keeps the accessibility state synchronized.','点击改变可见性，同时同步无障碍展开状态。',true)
for(const [id,en,cn,type] of [['checkbox','Checkboxes','复选框','checkbox'],['radio','Radio buttons','单选按钮','radio'],['switch','Toggle switches','开关','checkbox']])make(id,en,cn,['Design','Code'].map(v=>'<label class="row"><input type="'+type+'" name="topic">'+v+'</label>').join(''),id==='switch'?'input { appearance:none; border-radius:30px; width:48px; background:radial-gradient(circle at 12px,white 8px,transparent 9px) #bbb; height:24px; } input:checked { background:radial-gradient(circle at 35px,white 8px,transparent 9px) #6948d9; }':'input { width:20px; height:20px; }','','Native inputs handle keyboard selection. Matching radio names enforce a single choice.','原生控件支持键盘选择。同名的单选按钮只能选择一个。')
make('slider','Sliders','滑块','<label>Volume <input type="range" value="35"></label><output>35</output>','input { width:100%; }','document.querySelector("input").oninput = e => document.querySelector("output").value = e.target.value;','The input handler copies the range value to a visible output.','输入处理函数把滑块值复制到输出元素。')
make('progress','Progress bars','进度条','<progress value="35" max="100"></progress><button>Advance</button>','progress { width:100%; accent-color:#6948d9; }','document.querySelector("button").onclick = () => document.querySelector("progress").value += 10;','The progress element constrains its value to the maximum.','进度元素把值限制在最大值以内。')
make('loader','Loading indicators','加载指示器','<div role="status" aria-label="Loading"></div>','div { margin:auto; width:44px; height:44px; border:5px solid #eee; border-top-color:#6948d9; border-radius:50%; animation:spin 1s linear infinite; }\n@keyframes spin { to { transform:rotate(1turn); } } @media(prefers-reduced-motion:reduce){div{animation:none}}','','A differently colored edge makes rotation visible.','不同颜色的边框让旋转清晰可见。')
make('tooltip','Tooltips','工具提示','<button aria-describedby="hint">More info</button><span id="hint" role="tooltip">Keyboard users can focus here.</span>','span { display:none; padding:8px; } button:is(:focus,:hover) + span { display:block; }','','A sibling selector reveals help on hover or focus.','相邻兄弟选择器在悬停或聚焦时显示帮助。')
make('modal','Interactive modal','互动对话框','<button id="open">Show details</button><dialog><h2>Details</h2><button>Close</button></dialog>','dialog { border:none; border-radius:14px; } dialog::backdrop { background:#1b113c88; }',`const box = document.querySelector("dialog");
document.querySelector("#open").onclick = () => box.showModal();
box.querySelector("button").onclick = () => box.close();`,'showModal moves the dialog into the top layer and CSS styles its backdrop.','showModal 把对话框放到顶层，CSS 设置遮罩外观。',true)
make('banner','Notification banners','通知横幅','<article role="status">Changes saved <button>Dismiss</button></article>','article { display:flex; align-items:center; justify-content:space-between; }','document.querySelector("button").onclick = e => e.target.parentElement.hidden = true;','The dismiss control hides the parent status region.','关闭控件隐藏父级状态区域。')
make('accordion','Accordions','折叠面板','<details open><summary>How it works</summary>Open a native disclosure.</details><details><summary>Keyboard</summary>Press Enter.</details>','summary { cursor:pointer; font-weight:bold; } details { padding:12px; border-bottom:1px solid #ddd; }','','Summary toggles its parent details without a script.','summary 无需脚本即可切换父级 details 的状态。')
make('tabs','Tabs','选项卡',navBar.replaceAll('Home','Overview').replace('Work','Files'),'nav {border-bottom:2px solid #eee; margin-bottom:15px} nav button { background:white; color:#444; } nav .active { background:white; border-bottom:3px solid #6948d9; }',tabCode,'One handler per tab updates the panel and underline.','每个选项卡的处理函数更新面板和下划线。')
make('pagination','Pagination','分页',navBar.replaceAll('Home','1').replace('Work','2').replace('About','3'),'nav {justify-content:center} h2 {text-align:center}',tabCode,'Page buttons share one active state.','页码按钮共享一个激活状态。')
make('table','Tables','表格','<table><thead><tr><th>Task</th><th>Status</th></tr></thead><tbody><tr><td>Design</td><td>Done</td></tr><tr><td>Build</td><td>Next</td></tr></tbody></table>','table { border-collapse:collapse; width:100%; text-align:left; } th,td { padding:12px; border-bottom:1px solid #ddd; }','','Headers identify columns and collapsed borders create dividers.','表头标识列，合并边框形成分隔线。')
make('pricing','Pricing cards','价格卡片','<article><h2>Starter</h2><p>Free · 3 projects</p><details><summary>What’s included</summary>Local storage and export</details></article>','summary {cursor:pointer}','','Details keeps secondary plan information compact.','折叠区域收纳次要套餐信息。')
make('hero','Hero sections','首屏区域','<h1>Make space for ideas.</h1><p>Keep a daily notebook.</p><a href="#start">Explore</a><p id="start">Start with one line.</p>','h1 { font-size:clamp(25px,6vw,42px); line-height:1.05; } #start:not(:target) { display:none; }','','A fragment link targets the callout. Fluid type adjusts to the viewport.','锚点链接定位提示区，流式字号适应视口。')
make('footer','Footers','页脚','<footer>Field notes <a href="mailto:hello@example.com">Contact</a></footer>','footer { display:flex; justify-content:space-between; align-items:center; }','','A flex row separates identity and contact details.','弹性行分开站点名称与联系方式。')
make('gallery','Image galleries','图片库','<div class="grid">'+[0,1,2].map(n=>'<img src="'+art(n)+'" alt="Landscape '+(n+1)+'">').join('')+'</div>','img { width:100%; border-radius:6px; } img:hover { transform:scale(1.1); }','','The grid repeats flexible columns around a minimum image size.','网格根据图片最小尺寸重复弹性列。')
make('dashboard','Dashboards','仪表盘','<h2>Activity</h2><div class="grid"><article>Notes<h2>14</h2></article><article>Tasks<h2>8</h2></article></div><progress value="8" max="14"></progress>','progress { width:100%; accent-color:#6948d9; }','','Summary cards use equal tracks and progress spans the full width.','概览卡片使用等宽轨道，进度条占满宽度。')
make('dark-mode','Dark mode toggle','深色模式切换','<h2>My notes</h2><button>Toggle theme</button>','body.dark { background:#141420; } .dark main { color:white; background:#252535; }','document.querySelector("button").onclick = () => document.body.classList.toggle("dark");','The click handler switches a class on body. Descendant selectors change foreground and background together.','点击切换 body 上的类，后代选择器同步改变前景和背景。',true)
make('carousel','Image carousel','图片轮播','<img alt="Landscape" src="'+art(0)+'"><div class="row"><button>Previous</button><button>Next</button></div>','img { width:100%; }',`const images = ${JSON.stringify([0,1,2].map(art))};
let index = 0;
document.querySelectorAll("button").forEach((b,i) => {
  b.onclick = () => {
    index = (index + (i ? 1 : -1) + images.length) % images.length;
    document.querySelector("img").src = images[index];
  };
});`,'Buttons wrap an index around an array, then replace the image source.','按钮循环调整数组下标，再替换图片来源。',true)
make('password','Password visibility','密码显示切换','<label>Practice input<input type="password" autocomplete="off"></label><button>Show</button>','button { margin-top:10px; }',`const field = document.querySelector("input");
document.querySelector("button").onclick = e => {
  field.type = field.type === "password" ? "text" : "password";
  e.target.textContent = field.type === "password" ? "Show" : "Hide";
};`,'Switch the input type without replacing the field or losing its value. Use sample text only.','切换输入类型，保留字段和值。仅使用示例文字。',true)
make('clock','Live clock','实时时钟','<time></time>','time { font-size:30px; font-variant-numeric:tabular-nums; }','function tick() {\n  document.querySelector("time").textContent = new Date().toLocaleTimeString();\n}\ntick();\nsetInterval(tick, 1000);','A timer reads the system clock every second and updates time text.','定时器每秒读取系统时钟并更新文字。',true)
make('countdown','Countdown timer','倒计时','<h2>10</h2><button>Start</button>','h2 { font-size:32px; }',`document.querySelector("button").onclick = e => {
  e.target.disabled = true;
  let n = 10;
  const timer = setInterval(() => {
    document.querySelector("h2").textContent = --n;
    if (!n) { clearInterval(timer); e.target.disabled = false; }
  }, 1000);
};`,'An interval decrements a counter and stops at zero, re-enabling the button.','定时器递减计数，到零时停止并启用按钮。',true)
make('counter','Character counter','字数统计','<input maxlength="80" aria-label="Note"><output>0 / 80</output>','output { display:block; }','document.querySelector("input").oninput = e => document.querySelector("output").value = e.target.value.length + " / 80";','Each input event updates the length in UTF-16 code units.','每次输入后按 UTF-16 码元更新长度。',true)
make('cart','Shopping cart','购物车','<article>Notebook · $5</article><div class="row"><button>−</button><output>0 · $0</output><button>+</button></div>','.row { justify-content:space-between; margin-top:12px; }',`let quantity = 0;
document.querySelectorAll("button").forEach((button,i) => {
  button.onclick = () => {
    quantity = Math.max(0, quantity + (i ? 1 : -1));
    document.querySelector("output").value = quantity + " · $" + quantity * 5;
  };
});`,'Clamp quantity to zero before multiplying by the unit price.','先保证数量不小于零，再乘以单价。',true)
make('flashcards','Flashcards','记忆卡片','<article>What is HTML?</article><button>Flip</button><button>Next</button>','article { margin-bottom:12px; }',`const cards = [["What is HTML?", "Structure"], ["What is CSS?", "Presentation"]];
let index = 0, side = 0;
document.querySelectorAll("button").forEach((b,i) => {
  b.onclick = () => {
    if (i) { index = (index + 1) % cards.length; side = 0; }
    else side = 1 - side;
    document.querySelector("article").textContent = cards[index][side];
  };
});`,'Two indexes select a card and its front or back. The article displays the chosen string.','两个索引分别选择卡片及其正反面，文章区域显示对应字符串。',true)
make('todo','To-do list','待办清单','<form><input required aria-label="Task" placeholder="New task"><button>Add task</button></form><ul></ul>','li { cursor:pointer; } li.done { text-decoration:line-through; }',`const field = document.querySelector("input");
document.querySelector("form").onsubmit = e => {
  e.preventDefault();
  const item = document.createElement("li");
  item.textContent = field.value;
  item.onclick = () => item.classList.toggle("done");
  document.querySelector("ul").append(item);
  field.value = "";
};`,'Submitting appends a list item. Clicking toggles the class that draws a line through it.','提交时添加列表项，点击时切换删除线类。',true)
for(const [id,en,zh,title,tagline,first,second,d,z] of rows(`
portfolio|Portfolio|个人作品集|Mina Chen|Visual designer and illustrator.|gallery|footer|The header introduces the designer. A responsive project grid precedes contact details.|页头介绍设计师，响应式作品网格之后是联系方式。
education|Educational site|教育网站|Study room|Learn one concept each day.|flashcards|accordion|Memory cards store question state. Disclosures hold optional reading.|卡片保存问题状态，折叠区域放置选读资料。
blog|Blog|博客|Field notes|Dispatches from the coast.|card|gallery|A featured article pairs a landscape with reading metadata. A gallery adds related images.|精选文章配有风景图与阅读信息，下方图库补充相关图片。
product|Product landing page|产品落地页|Daybook|A notebook for every day.|hero|pricing|A call to action leads to a compact explanation with pricing details.|行动按钮指向简要说明，下方展示价格细节。
shop|E-commerce interface|电商界面|Paper supply|Small tools for big plans.|cart|gallery|Quantity state drives the subtotal above the collection of cover designs.|数量状态控制小计，下方展示封面设计。
docs|Documentation website|文档网站|Atlas docs|A pocket guide to interfaces.|search|accordion|A search field filters the index. Details elements reveal usage notes.|搜索框筛选索引，详情元素展开用法说明。
admin|Administrative dashboard|管理面板|Team overview|Monitor project activity.|dashboard|table|Summary metrics come before a semantic task table.|先展示概览指标，随后是语义化任务表格。
productivity|Personal productivity app|个人效率应用|Daily focus|Keep the next step in sight.|todo|progress|A form creates tasks in the DOM. A progress control tracks work sessions separately.|表单在 DOM 中创建任务，进度条单独记录工作轮次。
`)){
 const a=store[first],b=store[second]
 let source=`<header><b>${title}</b><nav><a href="#one">Explore</a><a href="#two">More</a></nav></header>
<main>
  <h1>${title}</h1>
  <p>${tagline}</p>
  <section id="one">${a.html.slice(6,-7)}</section>
  <section id="two">${b.html.slice(6,-7)}</section>
</main>
<footer>© ${title} · <a href="#">Back to top</a></footer>`
 const css=a.css+'\n'+b.css.slice(theme.length)+`
body { display:block; max-width:1040px; margin:auto; padding:clamp(16px,4vw,48px); }
header,footer { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; }
main { margin:32px auto; width:100%; padding:clamp(18px,5vw,58px); }
main > h1 { font-size:clamp(32px,5vw,54px); line-height:1.12; }
section { margin-top:28px; padding-top:24px; border-top:1px solid #dedee8; }
header a,footer a { background:transparent; color:#6948d9; }
@media(min-width:750px){ .grid { grid-template-columns:repeat(3,1fr); } }
`
 const js=[a,b].map((o,i)=>o.js?'{\n const root = document.querySelector("#'+(i?'two':'one')+'");\n'+o.js.replaceAll('document.querySelector','root.querySelector')+'\n}':'').join('\n')
 gallery.push({id,title:[en,zh],desc:[d,z],path:'templates/'+id,html:source,css,js})
}
}

