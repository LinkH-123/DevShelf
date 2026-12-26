// The frame has an opaque origin. No account data or session credentials are passed to it.
function inside(inspecting,zh){
 const send=(kind,data)=>parent.postMessage({devshelf:kind,data},'*')
 for(const key of ['localStorage','sessionStorage']){
   const map=new Map()
   try{Object.defineProperty(window,key,{value:{getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k),clear:()=>map.clear(),key:n=>[...map.keys()][n],get length(){return map.size}}})}catch{}
 }
 let count=0
 for(const type of ['log','info','warn','error','debug','table']){
  console[type]=(...args)=>{if(count++<200)send('log',[type,args.map(a=>{try{return typeof a==='object'?JSON.stringify(a):String(a)}catch{return String(a)}}).join(' ').slice(0,3000)])}
 }
 addEventListener('error',e=>console.error(e.message||'Error',e.lineno||''))
 addEventListener('unhandledrejection',e=>console.error(String(e.reason)))
 document.addEventListener('submit',e=>e.preventDefault())
 let ticks=0,start=performance.now()
 window.__loopCheck=()=>{if(++ticks%8192===0){if(performance.now()-start>1200)throw Error(zh?'循环耗时过长，已停止':'Long loop stopped')}}
 setInterval(()=>{start=performance.now();ticks=0},250)
 if(!inspecting)return
 let current,outline=false
 const all=()=>Array.from(document.body.querySelectorAll('*:not(script):not(style):not(link)')).slice(0,250)
 const label=e=>e.localName+(e.id?'#'+e.id:'')+(e.classList.length?'.'+Array.from(e.classList).join('.'):'')
 let disabled=new Map(), hidden=new Map()
 function rules(){let list=[];function walk(rs){for(const rule of rs){if(rule.selectorText&&rule.style)list.push(rule);else if(rule.cssRules)walk(rule.cssRules)}}for(const s of document.styleSheets){if(s.ownerNode===overlay)continue;try{walk(s.cssRules)}catch{}}return list}
 function snap(node){
  const els=all()
  current=els.includes(node)?node:els[0]
  if(!current)return
  const style=getComputedStyle(current),r=current.getBoundingClientRect()
  const matches=[]
  for(const [n,rule] of [...rules(),{selectorText:'[inline]',style:current.style}].entries()){
   let selector=rule.selectorText
   try{if(selector!=='[inline]'&&!current.matches(selector))continue}catch{continue}
   const index=selector==='[inline]'?'i'+els.indexOf(current):String(n)
   const props=[...rule.style].map(k=>[k,rule.style.getPropertyValue(k),true])
   for(const [key,val] of disabled)if(key.startsWith(index+':'))props.push([key.split(':')[1],val[0],false])
   if(props.length)matches.push({selector,index,props})
  }
  const computed={}
  for(const k of style)computed[k]=style.getPropertyValue(k)
  send('tree',{nodes:els.map(e=>[label(e),els.indexOf(e.parentElement),hidden.has(e)]),at:els.indexOf(current),html:current.outerHTML.slice(0,4000),w:Math.round(r.width),h:Math.round(r.height),matches,computed})
 }
 const overlay=document.createElement('style')
 function mark(){
  all().forEach(e=>e.removeAttribute('data-ds-picked'))
  current?.setAttribute('data-ds-picked','')
  overlay.textContent=(outline?'body * {outline:1px dashed #945cee !important}':'')+'[data-ds-picked]{outline:2px solid #7953ec!important;outline-offset:2px}'
 }
 document.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();snap(e.target);mark()},true)
 addEventListener('message',e=>{
  if(e.source!==parent||!Array.isArray(e.data))return
  let [op,id,prop]=e.data,el=all()[id]
  if(op==='pick'&&el)current=el
  if(op==='outline')outline=!outline
  if(op==='hide'&&el){if(hidden.has(el)){el.style.display=hidden.get(el);hidden.delete(el)}else{hidden.set(el,el.style.display);el.style.setProperty('display','none','important')}}
  if(op==='toggle'){
   const obj=id[0]==='i'?all()[+id.slice(1)]?.style:rules()[id]?.style,key=id+':'+prop
   if(!obj)return
   if(disabled.has(key)){obj.setProperty(prop,...disabled.get(key));disabled.delete(key)}
   else{disabled.set(key,[obj.getPropertyValue(prop),obj.getPropertyPriority(prop)]);obj.removeProperty(prop)}
  }
  snap(current);mark()
 })
 addEventListener('DOMContentLoaded',()=>{document.head.append(overlay);snap();mark()})
}
const here=(path,ref)=>{try{return decodeURIComponent(new URL(ref,'https://example.invalid/'+path).pathname.slice(1))}catch{return ''}}
function guarded(code,file,report){
 let ast
 try{ast=acorn.parse(code,{ecmaVersion:'latest',sourceType:'module',locations:true})}
 catch(e){report?.(file,e.loc?.line||1,e.message);return code}
 const edits=[]
 acorn.walk.full(ast,n=>{
  if(!['ForStatement','ForOfStatement','ForInStatement','WhileStatement','DoWhileStatement'].includes(n.type))return
  const {body:b}=n
  if(b.type==='BlockStatement')edits.push([b.start+1,'__loopCheck();'])
  else edits.push([b.start,'{__loopCheck();'],[b.end,'}'])
 })
 for(const [i,s] of edits.sort((a,b)=>b[0]-a[0]))code=code.slice(0,i)+s+code.slice(i)
 return code
}
function buildPreview(files,opts={}){
 const keys=Object.keys(files)
 const entry=opts.entry||keys.find(f=>f==='index.html')||keys.find(f=>f.endsWith('.html'))||'index.html'
 const doc=new DOMParser().parseFromString(files[entry]||'<body></body>','text/html')
 doc.querySelectorAll('base,meta[http-equiv]').forEach(n=>n.remove())
 const url=(type,text)=>'data:'+type+';charset=utf-8,'+encodeURIComponent(text)
 const data=f=>url(f.endsWith('.svg')?'image/svg+xml':'text/plain',files[f])
 for(const el of doc.querySelectorAll('img,source,video,embed,link[rel=icon]'))for(let k of ['src','srcset','poster','href']){
  if(!el.hasAttribute(k))continue
  const file=here(entry,el.getAttribute(k))
  if(Object.hasOwn(files,file))el.setAttribute(k,data(file))
 }
 const cssFile=(file)=>{
  const s=doc.createElement('style')
  s.textContent=String(files[file]).replace(/url\(["']?([^"')]+)["']?\)/g,(v,q)=>Object.hasOwn(files,here(file,q))?'url("'+data(here(file,q))+'")':v).replace(/<\/style/gi,'<\\/style')
  return s
 }
 const styles=[...doc.querySelectorAll('link[rel=stylesheet]')]
 for(let node of styles){let f=here(entry,node.getAttribute('href'));if(Object.hasOwn(files,f))node.replaceWith(cssFile(f));else node.remove()}
 if(!styles.length)for(let f of keys.filter(f=>f.endsWith('.css')))doc.head.append(cssFile(f))
 if(opts.center){let s=doc.createElement('style');s.textContent='body{display:grid;place-content:center;margin:0;min-height:100vh;background:radial-gradient('+ (dark()?'#777da434':'#8888ae40') +' 1px, transparent 1px) 0 0/16px 16px,'+(dark()?'#10141b':'#f4f6fa')+';color:'+(dark()?'white':'#15151a')+'}';doc.head.prepend(s)}
 const moduleUrl=(f,seen=[])=>{
  if(seen.includes(f))return url('text/javascript','throw Error("Circular preview import")')
  const source=guarded(files[f],f,opts.report).replace(/(\bfrom\s*|\bimport\s*)(["'])(\.{1,2}\/[^"']+)\2/g,(m,p,q,r)=>Object.hasOwn(files,here(f,r))?p+q+moduleUrl(here(f,r),[...seen,f])+q:m)
  return url('text/javascript',source)
 }
 function script(f){
  const s=doc.createElement('script')
  if(/^\s*(import |export )/m.test(files[f])){s.type='module';s.src=moduleUrl(f)}
  else s.textContent=guarded(files[f],f,opts.report).replace(/<\/script/gi,'<\\/script')
  return s
 }
 const externals=[...doc.querySelectorAll('script[src]')]
 for(let node of doc.querySelectorAll('script:not([src])'))if(!node.type||node.type==='module'||node.type.includes('javascript'))node.textContent=guarded(node.textContent,entry,opts.report)
 for(let node of externals){let f=here(entry,node.getAttribute('src'));if(Object.hasOwn(files,f)){let s=script(f);if(node.type==='module')s.type='module';if(node.defer){node.remove();doc.body.append(s)}else node.replaceWith(s)}else node.remove()}
 if(!externals.length){
  const js=keys.filter(f=>/\.m?js$/.test(f))
  const start=js.find(f=>f==='script.js'||f==='main.js')
  for(const f of start?[start]:js)doc.body.append(script(f))
 }
 const csp=doc.createElement('meta')
 csp.httpEquiv='Content-Security-Policy';csp.content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline' data:; img-src data: blob:; font-src data:; media-src blob: data:; connect-src data:; base-uri 'none'; form-action 'none'; frame-src 'none'"
 const boot=doc.createElement('script')
 boot.textContent='('+inside.toString()+')('+!!opts.inspect+','+(prefs.lang==='zh')+')'
 doc.head.prepend(csp,boot)
 return '<!doctype html>'+doc.documentElement.outerHTML
}
function runFrame(el,files,opts={}){if(el)el.srcdoc=buildPreview(files,opts)}
window.addEventListener('message',e=>{
 if(!e.source||e.source!==$('#preview')?.contentWindow||e.origin!=='null')return
 if(e.data?.devshelf==='log'&&Array.isArray(e.data.data))logMessage(...e.data.data)
 if(route==='inspector'&&e.data?.devshelf==='tree')drawInspection(e.data.data)
})
function logMessage(type,msg){
 let output=$('#logs');if(!output||output.children.length>200)return
 const item=document.createElement('div')
 item.className=type==='error'?'error':type==='warn'?'warning':''
 item.textContent=(type==='error'?t('Error · ','错误 · '):'')+msg
 output.append(item);output.scrollTop=output.scrollHeight
}


