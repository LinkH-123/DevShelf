const groups=(items,get)=>[...new Set(items.map(get))]
const entryLink=a=>link(a.path,`<div class="row">${a.lang?badge(a.lang,20):icon('book')}<h3>${esc(t(a.title))}</h3></div><p>${esc(t(a.desc))}</p>`,'','panel item')
const searchIndex=()=>[
 ...Object.entries(nav).map(([path,[ic,en,cn]])=>({path,title:[en,cn],desc:[en,cn],ic})),...docs,...gallery,...terms,
 ...stages.map((s,i)=>({...s,path:'roadmap/'+(i+1),desc:s.goal})),
 ...sheetNames().map(([id,name])=>({path:'cheats/'+id,title:[name+' cheat sheet',name+' 速查表'],desc:['Printable reference','可打印参考']})),
 ...Object.keys(attrsMap()).map(id=>({path:'html/attributes/'+id,title:id,desc:['HTML attribute','HTML 属性']}))]
const normalize=s=>String(s).toLowerCase().replace(/<|>|\(\)|[?？]/g,'').trim()
let index
function findMatches(q,all=index||=searchIndex()){
 const query=normalize(q),words=query.split(/\s+/).filter(w=>!['a','an','the','how','can','i','to','do','in','with','is','what'].includes(w))
 const boosts=[[/cent(er|re)|居中|中间/,['css/justify-content','css/place-items','css/margin','css/align-items','css/position','css/grid-template-columns']],[/dark|夜间|深色/,['js/dark-mode','settings']],[/click|点击/,['js/events','html/button']],[/responsive|手机|适配/,['css/media','html/viewport','css/container']],[/flex|弹性/,['css/justify-content','css/align-items','css/flex-direction']],[/grid|网格/,['css/grid-template-columns','css/place-items']],[/save|存储/,['js/localstorage','projects']],[/publish|发布|部署/,['git/pages']],[/form|表单/,['html/form','js/validation']],[/loop|循环/,['js/for','js/while']],[/background|背景/,['css/background']]].find(([re])=>re.test(query))?.[1]||[]
 return all.map(a=>{
  const names=[t(a.title),...(Array.isArray(a.title)?a.title:[]),a.id||''].map(normalize)
  const full=normalize([names,a.desc,a.path,a.group,a.params,a.syntax,a.detail,a.tip,a.example,a.lang==='js'?a.js:''].join(' '))
  const pos=boosts.indexOf(a.path)
  let score=names.includes(query)?300:pos>=0?250-pos:names.some(n=>n.startsWith(query))?180:names.some(n=>n.includes(query))?140:full.includes(query)?100:words.length&&words.every(w=>full.includes(w))?80:query.length>=3&&names.some(n=>n&&n.length<query.length+5&&distance(n,query)<=Math.max(1,Math.floor(query.length*.24)))?45:0
  return [score,a]
 }).filter(([s])=>s).sort((a,b)=>b[0]-a[0]).map(x=>x[1])
}
function distance(a,b){
 if(Math.abs(a.length-b.length)>5||b.length>65)return 99
 let prev=Array.from({length:b.length+1},(_,i)=>i)
 for(let i=1;i<=a.length;i++){let row=[i];for(let j=1;j<=b.length;j++)row.push(Math.min(prev[j]+1,row[j-1]+1,prev[j-1]+(a[i-1]!==b[j-1]?1:0)));prev=row}
 return prev[b.length]
}
function globalSearch(){
 showDialog(t('Search the library','搜索资料库'),searchBox(t('Concept, property or question…','输入概念、属性或问题…'),'query')+'<div id="results"></div>',true)
 const field=$('#query'),box=$('#results')
 let at=0
 function update(){
  let items=field.value?findMatches(field.value).slice(0,50):searchIndex().slice(0,18)
  box.innerHTML=items.map((a,i)=>link(a.path,`<span>${esc(t(a.title))}</span><small>${label(a.path.split('/')[0])}</small>`,a.ic||'file-text','choice row '+(i?'':'active'))).join('')||empty(t('No matches. Try a shorter keyword.','无匹配内容，试试更短的关键词。'))
  at=0;icons()
 }
 field.oninput=update
 field.onkeydown=e=>{const list=$$('a',box);if(!list.length)return
 if(e.key==='Enter')list[at].click()
 if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();list[at].classList.remove('active');at=(at+list.length+(e.key==='ArrowUp'?-1:1))%list.length;list[at].classList.add('active');list[at].scrollIntoView({block:'nearest'})}}
 update();field.focus()
}
function attrsMap(){
 const map=Object.create(null)
 for(const a of docs.filter(d=>d.tag))for(const name of a.params)(map[name]??=[]).push(a)
 return map
}
function filterable(list,fn){
 mount=()=>{const filter=$('#filter'),node=$('#items');filter.oninput=()=>{node.innerHTML=fn(filter.value?findMatches(filter.value,list):list)||empty(t('No results','无结果'));icons()};filter.oninput()}
 return searchBox(t('Filter entries…','筛选条目…'))+'<div id="items"></div>'
}
function library(){
 let article=lookup(route+'/'+sub)
 if(article)return articleView(article)
 let list=docs.filter(a=>route==='bookmarks'?marks.has(a.path):a.lang===route)
 let attrs=route==='html'&&sub==='attributes',alpha=sub==='az'
 let header=pageHead(label(route),list.length+' '+t('articles','篇文章'),route==='bookmarks'?'':[['',t('Topics','按主题')],['az','A–Z'],...(route==='html'?[['attributes',t('Attributes','属性')]]:[])].map(([id,n])=>link(route+(id?'/'+id:''),n,'','btn '+((sub||'')===id?'primary':''))).join(''))
 if(attrs){
  const map=attrsMap(),data=Object.keys(map).sort().map(k=>({id:k,title:k,desc:k}))
  let key=extra&&map[extra]?extra:''
  return header+(key?`<div class="panel pad stack"><h2>${esc(key)}</h2><p>${t('Supported elements','支持的元素')}</p><div class="row wrap">${map[key].map(a=>link(a.path,esc(a.title))).join('')}</div></div>`:'')+filterable(data,arr=>`<div class="row wrap section-title attributes">${arr.map(a=>link('html/attributes/'+a.id,esc(a.id),'','btn')).join('')}</div>`)
 }
 if(!list.length)return header+empty(t('Use the bookmark button on an article to save it here.','点击文章上的书签按钮即可收藏。'))
 if(alpha)list.sort((a,b)=>normalize(t(a.title)).localeCompare(normalize(t(b.title))))
 return header+filterable(list,arr=>groups(arr,a=>alpha?normalize(t(a.title))[0].toUpperCase():t(a.group)).map(g=>`<div class="section-title"><h2>${esc(g)}</h2></div><div class="grid3">${arr.filter(a=>(alpha?normalize(t(a.title))[0].toUpperCase():t(a.group))===g).map(entryLink).join('')}</div>`).join(''))
}
const labDrafts=new Map()
let labKey,labFile={},currentArticle
function sourceFiles(a){return {...filesFor(a),...a.assets}}
function labHTML(a){
 labKey=a.path
 const files=labDrafts.get(a.path)||sourceFiles(a)
 labDrafts.set(labKey,files)
 return `<div class="panel lab"><div><div id="labtabs" class="tabs"></div><div id="labeditor"></div></div><div><div class="bar">${t('Live preview','实时预览')}<div class="row">${ib('resetLab',t('Restore original','还原示例'),'rotate-ccw')}${ib('labRun',t('Run','运行'),'play')}</div></div>${frame()}</div></div><div class="row wrap">${button('openLab',t('Open in Playground','在实验室中打开'),'square-terminal','primary')}${button('labInspect',label('inspector'),'scan-search')}</div>`
}
function mountLab(a){
 const files=labDrafts.get(labKey)
 const f=labFile[labKey]||({css:'style.css',js:'script.js'})[a.lang]||'index.html'
 refreshCode=()=>runFrame($('#preview'),files)
 chooseLab=makeEditor($('#labeditor'),files,f,()=>queueRun(true),275)
 $('#labtabs').innerHTML=tabs(files,'labTab');refreshCode()
}
const tokens={
 document:['The current HTML document','当前 HTML 文档'],'.':['Access a property or method','访问属性或方法'],getElementById:['Find an element by its ID','按 ID 查找元素'],style:['Inline style declarations','行内样式声明'],color:['Text color property','文字颜色属性'],'=':['Assign a value','赋值'],';':['End the statement or declaration','结束语句或声明'],const:['Declare a binding that cannot be reassigned','声明不能重新赋值的绑定'],let:['Declare a block-scoped binding','声明块级变量'],return:['Send a result back to the caller','把结果返回给调用者'],function:['Define a function','定义函数'],querySelector:['Find the first matching element','查找首个匹配元素'],querySelectorAll:['Collect matching elements','收集匹配元素'],addEventListener:['Listen for an event','监听事件'],textContent:['Read or replace plain text','读取或替换纯文本'],classList:['Classes applied to this element','此元素上的类'],for:['Repeat with a counter or iterator','用计数器或迭代器重复执行'],if:['Run a branch when its test is truthy','条件成立时执行分支'],new:['Construct an instance','创建实例'],async:['Declare an asynchronous function','声明异步函数'],await:['Wait for a promise to settle','等待 Promise 落定'],'=>':['Introduce an arrow function body','引出箭头函数体'],'===':['Compare value and type','比较值与类型'],':':['Separate a name from a value','分隔名称和值'],',':['Separate items or arguments','分隔项目或参数'],'(':['Start a group or argument list','开始分组或参数列表'],')':['End a group or argument list','结束分组或参数列表'],'{':['Begin a block or object','开始代码块或对象'],'}':['Close a block or object','结束代码块或对象'],'"title"':['The requested element ID','要查找的元素 ID'],'"red"':['The new text color','新的文字颜色'],git:['Run the Git command-line tool','运行 Git 命令行工具'],class:['A reusable class name or class declaration','可复用类名或类声明'],id:['A unique document identifier','文档内的唯一标识'],href:['The link destination','链接目的地'],src:['The resource location','资源地址'],alt:['Alternative text for an image','图片的替代文字']
}
function explain(tok,lang){
 if(lang==='html'&&tok==='=')return t('Associate an attribute with its value','将属性与值关联')
 if(lang==='html'&&tok==='for')return t(vocabulary.for)
 if(lang==='git'&&Object.hasOwn(vocabulary,tok))return t(vocabulary[tok])
 if(lang==='js'&&tok==='switch')return t('Choose a matching branch','选择匹配的分支')
 if(lang==='js'&&tok==='class')return t('Define a class','定义类')
 if(lang==='js'&&tok==='value')return t('A control’s current value or the sample input','控件当前值或示例输入')
 if(lang==='js'&&tok==='add')return t('Add a class name','添加类名')
 if(Object.hasOwn(tokens,tok))return t(tokens[tok])
 let a=lookup(lang+'/'+tok.replace(/[<>/]/g,''))
 if(a&&tok[1]!=='/')return t(a.desc)
 if(tok.startsWith('</'))return t('Close this element','结束此元素')
 if(Object.hasOwn(vocabulary,tok))return t(vocabulary[tok])
 if(/^["'`]/.test(tok))return t('Literal text value','文本字面量')
 if(/^\d/.test(tok))return t('Numeric value or length','数字或长度')
 if(tok==='<'||tok==='>')return t('Tag boundary','标签边界')
 if(/^[-+/%*!=&|]+$/.test(tok))return t('Operator or separator','运算符或分隔符')
 return lang==='css'?t('Selector or declaration value','选择器或声明值'):lang==='html'?t('Attribute name or visible content','属性名或可见内容'):lang==='git'?t('Subcommand, option or path','子命令、选项或路径'):t('Identifier used by this statement','此语句使用的标识符')
}
function lineNote(line,lang){
 const s=line.trim(),id=s.match(/^([\w-]+)\s*:/)?.[1],tag=s.match(/^<([a-z0-9]+)/)?.[1]
 if(lang==='html'){
  if(/^<\//.test(s))return t('End the current element and return to its parent.','结束当前元素，返回父级。')
  if(/^<!doctype/i.test(s))return t('Parse the document in standards mode.','按标准模式解析文档。')
  if(tag&&lookup('html/'+tag))return t(lookup('html/'+tag).desc)
 }
 if(lang==='css'){
  if(id&&lookup('css/'+id))return t(lookup('css/'+id).desc)
  if(s.includes('{'))return t('Match the selector before the opening brace and apply the enclosed declarations to those nodes.','匹配左花括号前的选择器，把括号内的声明应用到相应节点。')
 }
 if(lang==='js'){
  if(s.includes('getElementById')&&s.includes('style.color'))return t('Find the heading with the given ID and change its inline text color.','按 ID 找到标题并改变行内文字颜色。')
  if(/function out/.test(s))return t('Define a helper that displays each result on a new line.','定义一个每行显示一个结果的辅助函数。')
  if(/textContent/.test(s))return t('Update the text displayed by this node.','更新此节点显示的文本。')
  if(/addEventListener|\.on\w+ =/.test(s))return t('Register work that will run when the event fires.','注册事件发生时要执行的操作。')
  if(/querySelector|getElementById/.test(s))return t('Look up matching elements in the current document.','在当前文档中查找匹配元素。')
  if(/^out\(/.test(s))return t('Evaluate the argument and send the result to the output helper.','计算实参并将结果交给输出函数。')
  if(/^(const|let) /.test(s))return t('Evaluate the expression on the right and bind it to the name on the left.','计算右侧表达式，将结果绑定到左侧名称。')
  if(/^return /.test(s))return t('End this call and pass its result to the caller.','结束此次调用，将结果传给调用方。')
 }
 if(s==='}')return t('Close the current block.','结束当前代码块。')
 return ''
}
function breakdown(source,lang){
 return source.split('\n').map((line,i)=>{
 if(!line.trim())return ''
 line=line.replace(/data:image\/svg\+xml,[^"' ]+/g,'data:image/svg+xml,…')
 let parts=line.match(/"[^"]*"|'[^']*'|`[^`]*`|<\/[\w-]+|[\w$-]+|===|=>|[^\s]/g)||[]
 return `<div class="breakline"><code>${i+1}　${esc(line)}</code><p>${esc(lineNote(line,lang))}</p><div class="token-list">${[...new Set(parts)].map(k=>`<span><code>${esc(k)}</code> ${esc(explain(k,lang))}</span>`).join('')}</div></div>`
 }).join('')
}
const levelWidget=()=>`<div class="row wrap levels">${levels().map((n,i)=>button('level:'+(i+1),(i+1)+' · '+n,'',prefs.level===i+1?'primary':'')).join('')}</div>`
function articleView(a){
 currentArticle=a
 const title=esc(t(a.title)),isGit=a.lang==='git',source=a[a.lang]||'',syntax=a.syntax||source
 const selected=marks.has(a.path)
 const others=docs.filter(o=>o!==a&&o.group[0]===a.group[0]),n=docs.indexOf(a)
 const related=others.sort((x,y)=>Math.abs(n-docs.indexOf(x))-Math.abs(n-docs.indexOf(y))).slice(0,4)
 const sections=[]
 function section(name,body){sections.push([name,body])}
 section(t('Syntax','语法'),syntaxCode(syntax,mode('file.'+a.lang))+(a.params?.length?`<details><summary>${a.lang==='html'?t('Supported attributes','支持的属性'):t('Values to try','可尝试的值')} · ${a.params.length}</summary><div class="row wrap">${a.params.map(k=>a.lang==='html'?link('html/attributes/'+k,esc(k)):`<code>${esc(k)}</code>`).join('')}</div></details>`:''))
 if(prefs.level>=2)section(t('How it works','工作原理'),`<p>${esc(t(notes[a.path]||a.detail))}</p>`+(a.selector?`<p>${t('This example applies the rule to','此示例将规则应用到')} <code>${esc(a.selector)}</code>. ${t('Compare the alternatives below, then edit the last declaration by hand.','比较下方选项，再手动编辑最后一条声明。')}</p>`:''))
 if(!isGit)section(t('Try it yourself','动手试一试'),labHTML(a))
 if(a.selector)section(t('Compare values','比较取值'),`<div class="grid2">${a.params.map((v,i)=>`<div class="panel value"><code>${esc(v)}</code>${frame('variant'+i,v)}</div>`).join('')}</div>`)
 if(prefs.level===3)section(t('Line-by-line breakdown','逐行解析'),breakdown(source,a.lang))
 if(prefs.level>=2&&!isGit){
 const examples=a.params?.length&&a.selector?t('Change the last value from ','将最后一个值从 ')+a.params[0]+t(' to ',' 改为 ')+a.params[1]+t('. Check which edge or part of the box moves.','，检查盒子的哪些部分发生变化。'):a.tag?t('Inspect the default element, then disable its styles one at a time. Check whether it still conveys the same meaning.','查看元素默认表现，再逐个禁用样式。检查语义是否仍然清楚。'):t('Predict the result before running the edited example. Compare the output with your prediction.','运行修改后的示例前先预测结果，再和输出对照。')
 section(t('Practice','练习'),'<p>'+esc(examples)+'</p>')
 }
 const stageIndex=stages.findIndex(s=>s.ids.includes(a.path)),applyTo=stageIndex>=0?stageIndex:a.lang==='css'?2:a.lang==='js'?6:0
 section(t('Common mistakes & good practice','常见错误与最佳实践'),`<p>${esc(t(a.tip))}</p>`+(isGit?'':`<p>${t('Practice in a project','在项目中练习')} · ${link('roadmap/'+(applyTo+1),t(stages[applyTo].project))}</p>`))
 section(t('Related concepts','相关概念'),`<div class="row wrap">${related.map(o=>link(o.path,esc(t(o.title)),'','btn')).join('')}</div>`)
 mount=()=>{
  if(!isGit){mountLab(a);if(a.selector&&editorFile==='style.css')cm.scrollIntoView({line:cm.lineCount()-1,ch:0},20)}
  if(a.selector)a.params.forEach((v,i)=>runFrame($('#variant'+i),starter(a.html,a.css.slice(0,a.css.lastIndexOf(a.id+':'))+a.id+': '+v+';\n}')))
  for(const span of $$('pre code span',main)){const tok=span.textContent.trim();if(tok)span.title=explain(tok,a.lang)}
 }
 return link(route,label(route),'book-open')+pageHead(title,t([['Beginner','入门'],['Intermediate','进阶'],['Advanced','高级']][a.level-1])+' · '+t(a.group),button('bookmark',selected?t('Saved','已收藏'):t('Bookmark','收藏'),'bookmark',selected?'active':''))+levelWidget()+
 `<div class="reading"><article><p class="lead">${esc(t(a.desc))}</p>${sections.map(([name,body],i)=>`<section id="s${i}" class="stack"><h2>${name}</h2>${body}</section>`).join('')}</article><aside class="toc"><h3>${t('On this page','本页目录')}</h3>${sections.map(([name],i)=>button('jump:s'+i,name,'','choice')).join('')}</aside></div>`
}
function roadmapView(){
 save('visited',true)
 const selected=Number(sub)-1
 if(stages[selected]){
  const s=stages[selected],i=selected,done=learned.has('stage'+i)
  return link('roadmap',label('roadmap'),'route')+pageHead((i+1)+'. '+t(s.title),t(s.goal),button('stage:'+i,done?t('Mark incomplete','标为未完成'):t('Complete level','完成本级'),'check','primary'))+
  `<div class="stack"><p>${t('Prerequisite','先修知识')} · ${i?link('roadmap/'+i,t(stages[i-1].title)):t('None','无')}</p><section class="panel pad stack"><h2>${t('Learning order','学习顺序')}</h2>${s.ids.map((path,n)=>`<div class="row"><input type="checkbox" aria-label="${esc(path)}" data-act="check:${path}" ${learned.has(path)?'checked':''}>${link(path,(n+1)+'. '+esc(t(lookup(path)?.title||path)))}</div>`).join('')}</section><section class="panel pad stack"><h2>${t('Independent project','独立项目')} · ${t(s.project)}</h2><p>${t(s.task)}</p><div class="row wrap">${button('challenge:'+i,t('Build from scratch','从零开始'),'code-xml','primary')}${button('skipStage:'+i,t('Skip mastered level','跳过已掌握的级别'),'skip-forward')}</div></section></div>`
 }
 return pageHead(label('roadmap'),t('Choose any level. Check off lessons or skip material you already know.','自由选择级别，勾选已学内容或跳过已掌握的知识。'))+`<div class="stack">${stages.map((s,i)=>`<div class="row panel pad"><input type="checkbox" data-act="stage:${i}" aria-label="${t(s.title)}" ${learned.has('stage'+i)?'checked':''}><a class="grow" href="#roadmap/${i+1}"><h3>${i+1}. ${t(s.title)}</h3><p>${t(s.project)}</p></a><small>${s.ids.filter(id=>learned.has(id)).length}/${s.ids.length}</small>${icon('chevron-right')}</div>`).join('')}</div>`
}
function toggleSet(set,k,key){set.has(k)?set.delete(k):set.add(k);save(key,[...set])}
const learningActions={
 stage:i=>{toggleSet(learned,'stage'+i,'learned');render(true)},skipStage:i=>{learned.add('stage'+i);save('learned',[...learned]);go(+i===12?'roadmap':'roadmap/'+(+i+2))},
 check:id=>toggleSet(learned,id,'learned'),challenge:i=>openFiles(starter(),t(stages[i].project)),
 jump:k=>$('#'+k).scrollIntoView({behavior:'smooth'}),level:n=>{prefs.level=+n;persist();render(true)},
 bookmark:()=>{toggleSet(marks,currentArticle.path,'bookmarks');render(true)},
 openLab:()=>openFiles(labDrafts.get(labKey),t(currentArticle.title)),
 labInspect:()=>go('inspector/'+labKey),labTab:f=>{labFile[labKey]=decodeURIComponent(f);chooseLab(labFile[labKey]);$('#labtabs').innerHTML=tabs(labDrafts.get(labKey),'labTab')},
 labRun:()=>refreshCode(),resetLab:()=>{if(confirm(t('Discard edits to this example?','放弃对此示例的修改吗？'))){labDrafts.delete(labKey);render(true)}}
}



