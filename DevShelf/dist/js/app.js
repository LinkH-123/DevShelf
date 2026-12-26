'use strict'
function shell(){
 document.documentElement.lang=t('en','zh-CN')
 document.documentElement.dataset.theme=prefs.theme
 document.body.classList.toggle('compact',prefs.collapsed)
 $('#skip').textContent=t('Skip to content','跳至主要内容')
 $('#top').innerHTML=`<div class="brand">${link('home','<img src="assets/mark.svg" alt="">DevShelf')}${ib('menu',t('Toggle sidebar','收起或展开侧栏'),'panel-left')}</div>
 <button class="search-btn" aria-label="${t('Search the library','搜索资料库')}" data-act="search">${icon('search',18)}<span>${t('Search the library...','搜索文档和工具…')}</span><kbd>Ctrl K</kbd></button>
 <div class="row nav-end">${button('language',t('EN','中文')+icon('chevron-down',13),'languages','plain')}${ib('theme',t('Switch theme','切换主题'),dark()?'sun':'moon')}<span class="divider"></span>${button('github','<span>'+esc(account?.login||t('Connect GitHub','连接 GitHub'))+'</span>','github','account', 'aria-label="GitHub"')}</div>`
 $('#side').innerHTML=`<nav>${[
 ['', ['home','roadmap','bookmarks']],
 [t('Library','学习资料'),['html','css','js','components','templates']],
 [t('Workspace','工作区'),['playground','projects','inspector','colors','fonts']],
 [t('Resources','实用参考'),['cheats','dictionary','git','shortcuts']]
 ].map(([title,keys])=>(title?`<div class="caption">${title}</div>`:'')+keys.map(navItem).join('')).join('')}</nav><div class="settings">${navItem('settings')}</div>`
}
function navItem(k){
 return `<a href="#${k}" title="${label(k)}" class="nav-${k}" ${k===route?'aria-current="page"':''}>${icon(nav[k][0],18)}<span>${label(k)}</span>${k==='bookmarks'&&marks.size?`<small>${marks.size}</small>`:''}</a>`
}
const quickStart=starter('<button class="btn">\n  Hello, world!\n</button>', '.btn {\n  background: #7855e8;\n  color: white;\n  border: none;\n  padding: 12px 24px;\n  border-radius: 8px;\n  font: 600 16px system-ui;\n  cursor: pointer;\n}\n.btn:hover { background: #6440ce; }',`const button = document.querySelector('.btn');\nbutton.addEventListener('click', () => {\n  button.textContent = 'You clicked me!';\n});`)
let quick=load('quick',quickStart)
function dashboard(){
 let pos=stages.findIndex((s,i)=>!learned.has('stage'+i)),fin=pos===-1
 if(fin)pos=12
 const st=stages[pos],done=stages.filter((s,i)=>learned.has('stage'+i)).length
 mount=()=>mountQuick()
 return pageHead(label('home'),t('Your personal web development workspace.','你的个人 Web 开发学习工作区。'),button('new',t('New project','新建项目'),'plus','primary'))+
 `<section class="hero panel">
 <div class="eyebrow">${icon('route',17)}${label('roadmap')} <span class="pipe"></span> ${t('Level','第')} ${pos+1} ${t('of','级 / 共')} 13${t('',' 级')}</div>
 <h2>${fin?t('Roadmap complete','已完成全部路线'):t(st.title)}</h2>
 <div class="meter-row"><div class="meter" role="progressbar" aria-label="${label('roadmap')}" aria-valuenow="${done}" aria-valuemax="13">${stages.map((s,i)=>`<b class="${learned.has('stage'+i)?'filled':i===pos?'current':''}"></b>`).join('')}</div><span>${done}/13 ${t('completed','已完成')}</span></div>
 <div class="row">${link('roadmap/'+(pos+1),fin?t('Review roadmap','复习路线'):done||load('visited',false)?t('Continue learning','继续学习'):t('Start learning','开始学习'),'play','btn primary')}${link('roadmap',t('View roadmap','查看路线'),'','btn ghost')}</div></section>
 <div class="section-title"><h2>${t('Reference libraries','参考文档')}</h2></div>
 <div class="ref-grid">${['html','css','js'].map((k,i)=>`<a href="#${k}" class="panel refcard ${k}"><div class="row">${badge(k,35)}<div><h3>${langs[k]}</h3><small>${docs.filter(a=>a.lang===k).length} ${t('articles','篇文章')}</small></div>${icon('chevron-right',18)}</div>${syntaxCode(['<h1>Hello, world!</h1>','.box { display: flex; }',"const sum = a + b;"][i],mode('x.'+k))}</a>`).join('')}</div>
 <div class="section-title"><h2>${t('Quick playground','随手练习')}</h2>${button('expand',t('Open playground','打开实验室'),'expand','plain subdued')}</div>
 <section class="panel quick"><div><div class="tabs" id="quickTabs"></div><div id="qe"></div></div><div><div class="bar"><span class="row"><i class="live-dot"></i>${t('Live preview','实时预览')}</span><div class="row">${ib('quickreset',t('Reset example','重置示例'),'rotate-ccw')}${button('quickrun',t('Run','运行'),'play','small-btn')}</div></div>${frame()}</div></section>`
}
function render(keep=false){
 const y=window.scrollY,sidebarY=$('#side nav')?.scrollTop||0,field=$('#filter')?.value
 const before=keep&&cm?{cursor:cm.getCursor(),scroll:cm.getScrollInfo(),history:cm.getHistory(),file:editorFile,code:cm.getValue()}:null
 activeCleanup();activeCleanup=mount=()=>{}
 ;[route,sub,extra]=(location.hash.slice(1)||'home').split('/')
 if(!Object.hasOwn(nav,route))route='home'
 document.body.classList.remove('menu-open','fullscreen')
 document.body.dataset.page=route
 if(modal.open)modal.close()
 shell()
 let views={home:dashboard,roadmap:roadmapView,html:library,css:library,js:library,git:library,bookmarks:library,components:galleryView,templates:galleryView,playground:playView,inspector:inspectView,projects:projectView,colors:colorsView,fonts:fontsView,cheats:cheatsView,dictionary:dictView,shortcuts:trainerView,settings:settingsView}
 main.innerHTML=views[route]()
 document.title=($('h1',main)?.innerText||label(route))+' · DevShelf'
 mount();icons()
 if(keep&&field&&$('#filter')){$('#filter').value=field;$('#filter').oninput?.()}
 if(keep&&before&&cm&&editorFile===before.file&&cm.getValue()===before.code){cm.setHistory(before.history);cm.setCursor(before.cursor);cm.scrollTo(before.scroll.left,before.scroll.top)}
 $('#side nav').scrollTop=sidebarY
 window.scrollTo(0,keep?y:0)
}
const actions={menu:()=>{if(matchMedia('(max-width:900px)').matches)document.body.classList.toggle('menu-open');else{prefs.collapsed=!prefs.collapsed;persist();document.body.classList.toggle('compact',prefs.collapsed)}},
 language:()=>showDialog(t('Language','语言'),['en','zh'].map(l=>button('lang:'+l,l==='en'?'English':'简体中文',prefs.lang===l?'check':'languages','choice')).join('')),
 lang:l=>{prefs.lang=l;persist();render(true)},theme:()=>{prefs.theme=dark()?'light':'dark';persist();render(true)},close:()=>modal.close(),
 search:globalSearch,github:githubDialog,new:newProject,expand:()=>openFiles(quick,t('Quick playground','随手练习')),
 quickreset:()=>{if(confirm(t('Reset your quick playground?','要重置随手练习吗？'))){quick={...quickStart};save('quick',quick);render(true)}},
 ...learningActions,...projectActions,...editorActions,...toolActions}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]')
 if(b){const [k,...rest]=b.dataset.act.split(':');actions[k]?.(rest.join(':'),b,e)}
 if(e.target.closest('a[href^="#"]')){modal.close();document.body.classList.remove('menu-open')}
})
$('#skip').onclick=e=>{e.preventDefault();main.focus()}
document.addEventListener('keydown',e=>{
 if(route==='shortcuts'&&e.target.id==='practice')return
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();globalSearch()}
 if(e.key==='Escape'&&!modal.open)document.body.classList.remove('menu-open','fullscreen')
},true)
window.addEventListener('hashchange',()=>render())
render()
checkAccount()

