for(const [en,cn,goal,z,project,cnP,ids,task,cnT] of rows(`
HTML fundamentals|HTML 基础|Write a complete page with a clear reading order.|写出阅读顺序清晰的完整页面。|Personal introduction page|个人介绍页|html/structure html/h1 html/p html/a html/img html/ul|Write a bio with two headings, a list, a link and an image with useful alt text.|写一份简介，包含两个标题、列表、链接和带替代文字的图片。
Advanced HTML|进阶 HTML|Choose semantic regions and accessible controls.|选择语义区域和无障碍控件。|Registration form|注册表单|html/semantic html/form html/types html/validation html/accessibility|Group two fields and test empty, invalid and valid submissions using the keyboard.|组合两个字段，用键盘测试空值、无效和有效提交。
CSS fundamentals|CSS 基础|Predict a box’s size and control text contrast.|预测盒子尺寸并控制文字对比度。|Styled profile page|带样式的个人资料页|html/connect css/selectors css/box-sizing css/padding css/color css/font-size|Make a 280px profile card. Add padding without increasing its outer width.|制作 280px 宽的名片，增加内边距但保持总宽度。
Flexbox and Grid|弹性布局与网格|Choose between one-axis and two-axis layout.|在单轴与双轴布局间选择。|Product gallery|产品图库|css/display css/justify-content css/align-items css/grid-template-columns css/gap|Align a toolbar and build a wrapping three-column gallery.|对齐工具栏并构建可换行的三列图库。
Responsive design|响应式设计|Adapt a layout to its available space.|根据可用空间调整布局。|Mobile-friendly homepage|移动端友好首页|html/viewport css/units css/functions css/media css/container|Test at 375px, 768px and 1366px without horizontal overflow.|在三种宽度下测试，确保无横向溢出。
CSS animations|CSS 动画|Distinguish a transition from a keyframe animation.|区分过渡和关键帧动画。|Animated landing page|动画落地页|css/states css/transform css/transition css/animation|Animate a button on focus. Provide a reduced-motion alternative.|给焦点按钮添加动画，并提供减少动态效果的方案。
JavaScript fundamentals|JavaScript 基础|Combine values, functions and decisions.|组合数值、函数和条件判断。|Calculator|计算器|js/variables js/types js/operators js/if js/functions js/arrays js/objects|Write four arithmetic functions and handle division by zero.|编写四个算术函数并处理除零。
DOM manipulation|DOM 操作|Read and update nodes without reloading.|无需刷新即可读取和更新节点。|To-do list|待办清单|js/dom js/queryselector js/classlist js/create|Add list items, toggle their state and remove them individually.|添加列表项，切换状态，逐项删除。
Events and interactions|事件与交互|Respond to clicks, typing and form submission.|响应点击、输入和提交。|Interactive quiz|互动测验|js/events js/mouse js/validation js/timers|Update a score after each answer and provide a reset button.|每次作答后更新得分并提供重置按钮。
Data storage|数据存储|Serialize state and recover it safely.|序列化状态并安全地还原。|Personal flashcard application|个人记忆卡片|js/json js/localstorage js/sessionstorage js/errors|Save three cards and verify the parsed values. Test persistence in an exported page.|保存三张卡片并检查解析值，在导出页面中测试持久化。
APIs and asynchronous JavaScript|API 与异步 JavaScript|Handle loading, success and failure states.|处理加载、成功和失败状态。|Weather dashboard|天气面板|js/promises js/fetch js/async js/errors js/modules|Render a temperature from local JSON, then handle malformed data.|从本地 JSON 显示气温，再处理格式错误的数据。
Git and GitHub|Git 与 GitHub|Track, review and publish a site.|追踪、审查并发布网站。|Publish a complete website|发布完整网站|git/repository git/init git/stage git/commit git/push git/pages|Review a diff, make a focused commit and check all published paths.|检查差异，进行一次有明确目的的提交，并检查所有发布路径。
Independent development|独立开发|Plan, implement, test and maintain an original site.|规划、实现、测试并维护原创网站。|Complete personal website|完整个人网站|html/accessibility css/media js/events git/pages|Sketch a sitemap, build from blank files and test with a keyboard and a small screen.|画出站点地图，从空文件开始构建，使用键盘和小屏幕测试。
`))stages.push({title:[en,cn],goal:[goal,z],project:[project,cnP],ids:ids.split(' '),task:[task,cnT]})
for(const [id,en,cn,d,z,code,advice,c] of rows(`
repository|Create a repository|创建仓库|On GitHub choose New repository, name it, choose visibility and create it. Start empty for an existing local project.|在 GitHub 新建仓库，填写名称，选择可见性后创建。已有本地项目时建议新建空仓库。|git remote add origin https://github.com/OWNER/REPO.git|Replace both placeholders. Inspect existing remotes with git remote -v first.|替换两个占位符。先用 git remote -v 查看已有远程地址。
clone|Clone a repository|克隆仓库|Copy the repository history and check out its default branch in a new folder.|复制仓库历史并在新目录检出默认分支。|git clone https://github.com/OWNER/REPO.git~cd REPO|Cloning already sets origin. Do not initialize again.|克隆会设置 origin，无需重复初始化。
init|Initialize Git|初始化 Git|Open your project folder in a terminal and start local tracking.|在终端打开项目文件夹，开始本地跟踪。|git init -b main~git status|Check the directory before initializing to avoid nested repositories.|先检查目录，避免嵌套仓库。
stage|Stage changes|暂存更改|Choose which file changes belong in the next snapshot.|选择下次快照要包含的文件改动。|git add index.html style.css~git diff --staged|Files edited again need to be staged again.|再次修改文件后需要重新暂存。
commit|Commit changes|提交更改|Record staged changes with a short meaningful message.|用简短明确的信息记录暂存的更改。|git commit -m "Add mobile navigation"~git log --oneline|A commit is local until pushed.|提交在推送前保留在本地。
push|Push and pull|推送与拉取|Push publishes local commits. Pull fetches changes and integrates them into the current branch.|推送发布本地提交，拉取获取更改并整合到当前分支。|git push -u origin main~git pull --ff-only|If histories diverge, inspect both sides before merging.|历史分叉时，先查看双方变更再合并。
branch|Branches|分支|A branch names a moving line of commits. Create one for a focused feature.|分支指向不断更新的提交序列。每个功能可单独建分支。|git switch -c feature/menu~git status|Check your active branch before committing.|提交前检查当前分支。
merge|Merge branches|合并分支|Switch to the destination and integrate a completed branch.|切到目标分支，再整合已完成分支。|git switch main~git merge feature/menu|Run the site and tests after integration.|合并后运行网站和测试。
conflicts|Resolve merge conflicts|解决合并冲突|Open conflicting files, compare the marked sections, edit the final text and remove all conflict markers.|打开冲突文件，比较标记区域，编辑最终文本，清除冲突标记。|git status~git add index.html~git merge --continue|Check both versions before staging. These commands assume a merge is in progress.|暂存前检查两个版本。这些命令假设合并正在进行。
pr|Pull requests|拉取请求|Push a feature branch, then use Compare & pull request on GitHub. Choose the destination branch and describe how to test.|推送功能分支，在 GitHub 创建拉取请求，选择目标分支并说明测试方法。|git push -u origin feature/menu|Review the Files changed tab before requesting review.|请求审查前检查文件差异。
team|Collaboration|团队协作|Fetch remote work without changing your working tree and compare it to your branch.|获取远程工作而不修改工作区，然后与当前分支比较。|git fetch origin~git log HEAD..origin/main --oneline|Agree on branch ownership and check open reviews.|约定分支负责人并查看待处理审查。
ignore|Ignore local files|忽略本地文件|Create .gitignore in your project root. Add one pattern per line to exclude untracked files.|在项目根目录创建 .gitignore，每行写一个规则排除未跟踪文件。|node_modules/~.env~*.log|Ignoring an already tracked file will not erase its history.|忽略已跟踪文件不会删除历史记录。
pages|Deploy with GitHub Pages|使用 GitHub Pages 部署|Put index.html and its assets in the publishing root. Push, then open Settings › Pages. Choose Deploy from a branch, select main and / (root), then Save.|将 index.html 和资源放在发布根目录，推送后进入设置中的 Pages。选择从分支部署，选 main 和根目录并保存。|git add index.html style.css script.js~git commit -m "Publish site"~git push origin main|Wait for the Pages build, open Visit site and check relative paths. Publish only public assets. A Node service needs its own host.|等待构建后打开站点检查相对路径。仅发布公开资源。Node 服务需另行托管。
domain|Custom domains|自定义域名|Verify domain ownership in GitHub settings, save the subdomain under Pages, then add a CNAME at your DNS provider.|在 GitHub 设置验证域名所有权，在 Pages 保存子域名，再到 DNS 提供商添加 CNAME。|www CNAME OWNER.github.io|Use your account hostname without a project path. Check DNS before enforcing HTTPS.|目标是账户主机名，不含项目路径。确认 DNS 后再启用 HTTPS。
`))add('git',['Version control','版本控制'],id,[en,cn],[d,z],{git:code.replaceAll('~','\n')},[advice,c],{detail:[advice,c],level:['merge','conflicts','domain'].includes(id)?2:1})
for(const [en,cn,d,z,ex,e] of rows(`
Syntax|语法|Rules for writing valid code.|编写有效代码的规则。|A CSS declaration separates name and value with a colon.|CSS 声明用冒号分隔名称和值。
Attribute|特性|Information written in an HTML opening tag.|写在 HTML 开始标签里的信息。|alt describes an image.|alt 描述图片。
Property|属性|A named style or object field.|命名样式或对象字段。|color controls text color.|color 控制文字颜色。
Parameter|形参|A name that receives input in a function definition.|函数定义中接收输入的名称。|n in function double(n) {}|function double(n) {} 中的 n
Argument|实参|A value passed when calling a function.|调用函数时传入的值。|4 in double(4)|double(4) 中的 4
Method|方法|A function accessed through an object.|通过对象访问的函数。|array.push adds an item.|array.push 添加项目。
Object|对象|A collection of named values.|一组命名值。|A profile stores name and age.|个人资料存储姓名与年龄。
DOM|文档对象模型|The browser’s object tree for a document.|浏览器为文档建立的对象树。|querySelector finds a node.|querySelector 查找节点。
API|应用程序接口|An agreed way for programs to communicate.|程序之间约定的交互方式。|Fetch requests a resource.|Fetch 请求资源。
Framework|框架|A structure that organizes application behavior.|组织应用行为的结构。|A router dispatches a URL to a page.|路由把网址分发到页面。
Library|程序库|Reusable code you can call.|可调用的复用代码。|CodeMirror provides editing.|CodeMirror 提供编辑功能。
Repository|仓库|Files and their version history.|文件及其版本历史。|A site can share one Git repository.|网站代码可放在同一 Git 仓库。
Hosting|托管|Serving files to visitors over a network.|通过网络为访客提供文件。|Pages can serve a portfolio.|Pages 可托管作品集。
Deployment|部署|Releasing a version to its environment.|将版本发布到目标环境。|Publish a new homepage.|发布新首页。
Frontend|前端|The interface running in a browser.|在浏览器运行的界面。|A search form.|搜索表单。
Backend|后端|Server code that handles requests.|处理请求的服务端代码。|A route saves a draft.|接口保存草稿。
Database|数据库|An organized store of queryable records.|有组织且可查询的数据集合。|A table stores products.|表格存放商品记录。
Rendering|渲染|Turning source and state into pixels.|把源代码和状态转换成像素。|The browser paints a rounded button.|浏览器绘制圆角按钮。
Authentication|身份验证|Checking who is using a service.|验证服务使用者的身份。|Sign in with GitHub.|用 GitHub 登录。
Selector|选择器|A pattern that matches elements.|匹配元素的模式。|.card selects a class.|.card 选择一个类。
Event|事件|A signal that something happened.|表示某事发生的信号。|A click triggers a listener.|点击触发监听器。
Callback|回调|A function passed to be called later.|传入以便稍后调用的函数。|A timer invokes a callback.|定时器调用回调。
Viewport|视口|The visible area of a page.|页面可见区域。|A phone can have a 375px viewport.|手机视口可以是 375px。
Cascade|层叠|Rules for resolving competing declarations.|决定多个声明优先顺序的规则。|Later rules can win a tie.|条件相同时后写的规则可胜出。
`))terms.push({title:[en,cn],desc:[d,z],example:[ex,e],path:'dictionary/'+slug(en)})
for(let [en,cn,win,mac] of rows(`
Undo|撤销|Ctrl+Z|Meta+Z
Redo|重做|Ctrl+Y|Meta+Shift+Z
Find|查找|Ctrl+F|Meta+F
Select all|全选|Ctrl+A|Meta+A
Copy|复制|Ctrl+C|Meta+C
Paste|粘贴|Ctrl+V|Meta+V
Cut|剪切|Ctrl+X|Meta+X
Global search|全局搜索|Ctrl+K|Meta+K
Run preview|运行预览|Ctrl+Enter|Meta+Enter
Save|保存|Ctrl+S|Meta+S
Indent|缩进|Tab|Tab
Unindent|减少缩进|Shift+Tab|Shift+Tab
Toggle line comment|切换行注释|Ctrl+/|Meta+/
`))shortcuts.push({title:[en,cn],win,mac})

