'use strict'
const $=(q,root=document)=>root.querySelector(q), $$=(q,root=document)=>Array.from(root.querySelectorAll(q))
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const pair=(en,zh)=>[en,zh], rows=s=>s.trim().split('\n').filter(Boolean).map(line=>line.split('|'))
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('devshelf.'+k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('devshelf.'+k,JSON.stringify(v));return true}catch{toast(t('Storage unavailable or full. Export a ZIP before leaving.','存储空间不足或无法访问，请在离开前导出 ZIP。'));return false}}
const prefs={lang:'en',theme:'dark',level:1,collapsed:false,size:15,delay:450,auto:true,hints:false,editor:'auto',os:'win',...load('preferences',{})}
const t=(en,cn)=>Array.isArray(en)?en[+(prefs.lang==='zh')]:prefs.lang==='zh'&&cn!==undefined?cn:en
const persist=()=>save('preferences',prefs)
const nav={
 home:['layout-dashboard','Dashboard','概览'],roadmap:['route','Learning Roadmap','学习路线'],bookmarks:['bookmark','Bookmarks','书签'],
 html:['file-code-2','HTML Library','HTML 文档'],css:['hash','CSS Library','CSS 文档'],js:['braces','JavaScript Library','JavaScript 文档'],components:['blocks','Components','组件库'],templates:['panels-top-left','Website Templates','网站模板'],
 playground:['square-terminal','Code Playground','代码实验室'],projects:['folder-closed','My Projects','我的项目'],inspector:['scan-search','CSS Inspector','CSS 检查器'],colors:['palette','Color Tools','色彩工具'],fonts:['type','Font Library','字体库'],
 cheats:['notebook-text','Cheat Sheets','速查表'],dictionary:['book-a','Dictionary','编程词典'],git:['git-branch','Git & GitHub','Git 与 GitHub'],shortcuts:['keyboard','Shortcut Trainer','快捷键练习'],settings:['settings','Settings','设置']
}
const label=k=>nav[k]?t(...nav[k].slice(1)):k
const icon=(name,sz=17)=>name?`<i data-lucide="${name}" width="${sz}" height="${sz}"></i>`:''
const icons=()=>lucide.createIcons({attrs:{'aria-hidden':'true','stroke-width':1.8}})
const button=(act,name,ic='',cl='',attrs='')=>`<button type="button" class="${cl}" data-act="${esc(act)}" ${attrs}>${icon(ic)}${name}</button>`
const ib=(act,name,ic,cl='')=>button(act,'',ic,'plain square '+cl,`title="${esc(name)}" aria-label="${esc(name)}"`)
const link=(to,name,ic='',cl='')=>`<a href="#${esc(to)}" class="${cl}">${icon(ic)}${name}</a>`
const go=to=>{if(location.hash==='#'+to)render();else location.hash=to}
const pageHead=(name,desc='',actions='')=>`<div class="page-head"><div><h1>${name}</h1>${desc?`<p>${desc}</p>`:''}</div><div class="row wrap">${actions}</div></div>`
const options=(items,val)=>items.map(i=>{let [v,s]=Array.isArray(i)?i:[i,i];return `<option value="${esc(v)}" ${String(val)===String(v)?'selected':''}>${esc(s)}</option>`}).join('')
const searchBox=(placeholder,id='filter')=>`<label class="find">${icon('search')}<input type="search" id="${id}" aria-label="${placeholder}" placeholder="${placeholder}"></label>`
const frame=(id='preview',name=t('Live preview','实时预览'))=>`<iframe id="${id}" title="${esc(name)}" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe>`
const starter=(html='',css='',js='')=>({'index.html':html,'style.css':css,'script.js':js})
const langs={html:'HTML',css:'CSS',js:'JavaScript',git:'Git'}
const mode=f=>({html:'htmlmixed',js:'javascript',css:'css',json:'application/json'})[f.split('.').pop()]||'text/plain'
const filesFor=a=>a.files||starter(a.html,a.css,a.js)
const syntaxCode=(code,m='javascript')=>{let el=document.createElement('code');el.className='cm-s-'+(dark()?'material-darker':'default');CodeMirror.runMode(code,m,el);return `<pre>${el.outerHTML}</pre>`}
const dark=()=>prefs.theme==='dark'
const main=$('#main'),modal=$('#modal')
let toastTimer,route='',sub='',extra='',activeCleanup=()=>{},mount=()=>{},dialogAction=()=>{}
function toast(s){let node=$('#toast');node.textContent=s;node.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.classList.remove('show'),3400)}
function showDialog(title,body,wide=false){
 modal.className=wide?'wide':''
 modal.innerHTML=`<div class="bar"><h2>${title}</h2>${ib('close',t('Close','关闭'),'x')}</div><div class="dialog-body">${body}</div>`
 if(!modal.open)modal.showModal()
 icons()
}
function ask(title,def,callback,note=''){
 showDialog(title,`<form id="ask"><p>${note}</p><input required value="${esc(def)}" aria-label="${esc(title)}" maxlength="180"><div class="row end">${button('close',t('Cancel','取消'))}<button class="primary">${t('Confirm','确认')}</button></div></form>`)
 $('#ask input').select();$('#ask').onsubmit=e=>{e.preventDefault();let s=$('#ask input').value.trim();if(s){modal.close();callback(s)}}
}
const docs=[],gallery=[],terms=[],stages=[],shortcuts=[]
const slug=s=>s.toLowerCase().replaceAll(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
function add(lang,group,id,title,desc,code,tip,opts={}){
 const a={lang,group,id,title,desc,tip,level:1,...(typeof code==='string'?{[lang]:code}:code),...opts}
 a.path=lang+'/'+id;docs.push(a);return a
}
const lookup=id=>docs.find(a=>a.path===id)
const learned=new Set(load('learned',[])),marks=new Set(load('bookmarks',[]))
function badge(lang,size=32){
 if(lang==='js')return `<svg class="brand-icon" viewBox="0 0 36 36" width="${size}" height="${size}"><rect width="36" height="36" rx="3" fill="#f5d952"/><text font-family="Arial" x="33" y="31" text-anchor="end" font-size="19" font-weight="bold" fill="#171916">JS</text></svg>`
 if(!['html','css'].includes(lang))return icon('git-branch',size)
 return `<svg class="brand-icon" viewBox="0 0 32 36" width="${size}" height="${size}" fill="${lang==='html'?'#ee582e':'#287fe5'}"><path d="M0 0h32l-3 32-13 4-13-4z"/><path fill="#fff" opacity=".15" d="M16 3h13l-2.6 26.6L16 32.5z"/><path fill="#fff" d="${lang==='html'?'M6 7h20l-.4 4H10.5l.4 4h14.3L24 26l-8 2.4L8 26l-.5-6h4l.3 3 4.2 1.2 4.3-1.2.4-4H7z':'M6 7h20l-2 19-8 2.4L8 26l-.5-6h4l.3 3 4.2 1.2 4.3-1.2.4-4H11l-.4-4h10.6l.4-4H6.4z'}"/></svg>`
}
