const variation=a=>({...a,path:a.path+'/alt',css:a.css.replaceAll('#6948d9','#04766b').replaceAll('#eeebff','#cef6eb')+'\nbody { background:#133438; }\nmain { border-radius:2px; box-shadow:7px 7px #79ddc1; border:2px solid #062f2f; }\nmain,button,article,input,a { font-family:Georgia,serif; border-radius:2px; }\nmain { padding:30px; }\nbutton { border-bottom:3px solid #073c39; }'})
function galleryView(){
 const list=gallery.filter(a=>a.path.startsWith(route+'/')),source=list.find(a=>a.id===sub)
 if(source){
  const a=extra==='alt'?variation(source):source
  currentArticle=a
  mount=()=>mountLab(a)
  return link(route,label(route),'blocks')+pageHead(t(a.title),t(a.desc),button('scratch',t('Build from scratch','从零开始'),'code-xml','primary'))+
  `<div class="stack"><div class="row">${[source.path,source.path+'/alt'].map((p,i)=>link(p,i?t('Editorial','衬线风格'):t('Classic','经典风格'),'','btn '+(p===a.path?'primary':''))).join('')}</div>${labHTML(a)}
  <section class="panel pad stack"><h2>${t('Structure & behavior','结构与行为')}</h2><p>${t(a.desc)} ${t('Select a node in the inspector to trace its parents and disable individual styles.','在检查器中选择节点，查看父级并逐个禁用样式。')}</p>${levelWidget()}${prefs.level===1?syntaxCode(a.html.slice(0,500),'htmlmixed'):prefs.level===2?['html','css','js'].filter(k=>a[k]).map(k=>`<h3>${langs[k]}</h3>${syntaxCode(a[k],mode('x.'+k))}`).join(''):['html','css','js'].map(k=>breakdown(a[k],k)).join('')}</section></div>`
 }
 const cards=items=>items.map(a=>`<a href="#${a.path}" class="panel tile"><div>${frame('thumb-'+a.id,t(a.title))}</div><h3>${t(a.title)}</h3><small>${route==='templates'?t('View source','查看源码'):t('2 variations','2 种风格')}</small></a>`).join('')
 mount=()=>{
  let observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){observer.unobserve(e.target);const a=list.find(a=>a.id===e.target.id.slice(6));runFrame(e.target,filesFor(a))}}))
  const update=()=>{observer.disconnect();const items=$('#filter').value?findMatches($('#filter').value,list):list;$('#gallery').innerHTML=cards(items)||empty(t('No results','无结果'));$$('#gallery iframe').forEach(f=>{f.tabIndex=-1;observer.observe(f)})}
  $('#filter').oninput=update;update();activeCleanup=()=>observer.disconnect()
 }
 return pageHead(label(route),t('Study a working example or recreate it in an empty editor.','研究可运行的示例，或在空白编辑器中重建。'))+searchBox(t('Filter examples…','筛选示例…'))+'<div id="gallery" class="grid3"></div>'
}
function inspectView(){
 const key=sub?sub+'/'+extra:'components/card'
 let a=gallery.find(o=>o.path===key)||lookup(key)
 if(currentArticle?.path===key+'/alt')a=currentArticle
 const p=sub==='project'?projects.find(p=>p.id===extra):null
 let files=p?.files||labDrafts.get(a?.path)||sourceFiles(a||gallery[0])
 mount=()=>{runFrame($('#preview'),files,{inspect:true,entry:p?.entry});$('#pick-example').onchange=e=>go('inspector/'+e.target.value)}
 return pageHead(label('inspector'),t('Select an element in the preview. All edits here are temporary.','点击预览中的元素。这里的修改都是临时的。'),button('outline',t('Boundaries','边界'),'scan')+button('restartInspector',t('Reset','重置'),'rotate-ccw'))+
 `<div class="grid2 inspector"><div class="stack"><select id="pick-example" aria-label="${t('Example','示例')}">${options([...projects.map(p=>['project/'+p.id,p.name]),...gallery.map(a=>[a.path,t(a.title)]),...(a?.lang?[[key,t(a.title)]]:[])],key)}</select><div class="panel">${frame()}</div><h2>${t('Document tree','文档树')}</h2><div class="panel" id="tree"></div></div><section class="panel pad stack" id="rules">${t('Select an element','请选择元素')}</section></div>`
}
function drawInspection(data){
 const {nodes,at,html,w,h,matches,computed:c}=data
 if(!Array.isArray(nodes)||!$('#rules'))return
 const prev=$('#tree').scrollTop,rs=$('#rules').scrollTop
 $('#tree').innerHTML=nodes.map(([name,parent,hidden],i)=>{
  let depth=0
  while(parent>=0&&depth<14){depth++;parent=nodes[parent]?.[1]??-1}
  return `<div class="row" style="padding-left:${depth*13}px">${button('node:'+i,esc(name),'','choice grow '+(i===at?'active':''))}${ib('hideNode:'+i,t('Toggle visibility','切换可见性'),hidden?'eye-off':'eye')}</div>`
 }).join('')
 $('#tree').scrollTop=prev
 $('#rules').innerHTML=`<h2>${esc(nodes[at]?.[0])} · ${+w} × ${+h}</h2><pre>${esc(html)}</pre>
 <h3>${t('Box model','盒模型')}</h3><div class="boxModel">margin · ${esc(c.margin)}<div>border · ${esc(c['border-width'])}<div>padding · ${esc(c.padding)}<div>${esc(c.width)} × ${esc(c.height)}</div></div></div></div>
 <p>display · ${esc(c.display)}　position · ${esc(c.position)}</p><h3>${t('Matching declarations','匹配的样式声明')}</h3>
 ${matches.map(m=>`<div><code>${esc(m.selector)}</code>${m.props.map(([k,v,on])=>`<label class="decl"><input type="checkbox" data-act="decl:${esc(m.index+':'+k)}" ${on?'checked':''}>${esc(k)}: ${esc(v)}</label>`).join('')}</div>`).join('')}
 <details><summary>${t('Computed styles','计算样式')}</summary>${Object.entries(c).map(([k,v])=>`<div class="decl">${esc(k)}: ${esc(v)}</div>`).join('')}</details>`
 $('#rules').scrollTop=rs;icons()
}
const sendInspector=(...args)=>$('#preview').contentWindow.postMessage(args,'*')
function dictView(){
 const list=[...terms].sort((a,b)=>a.title[0].localeCompare(b.title[0]))
 let focus=list.find(a=>a.path==='dictionary/'+sub)
 return pageHead(label('dictionary'))+(focus?entryLink(focus)+`<p>${t(focus.example)}</p>`:'')+filterable(list,items=>`<div class="stack spaced">${items.map(a=>`<article class="panel pad"><h3>${a.title.join(' · ')}</h3><p>${t(a.desc)}</p><small>${t('Example','示例')} · ${t(a.example)}</small></article>`).join('')}</div>`)
}
function sheetNames(){return [['html','HTML'],['css','CSS'],['js','JavaScript'],['dom','DOM'],['flex','Flexbox'],['grid','Grid'],['git','Git'],['keys',label('shortcuts')]]}
function cheatsView(){
 let key=sub||'html',name=sheetNames().find(x=>x[0]===key)?.[1]||''
 const filter={dom:'DOM & events',flex:'Flexbox',grid:'Grid'}[key]
 const list=key==='keys'?shortcuts.map(o=>({title:o.title,desc:[o.win+' / '+o.mac,o.win+' / '+o.mac]})):docs.filter(a=>filter?a.group[0]===filter:a.lang===key)
 return pageHead(label('cheats')+' · '+name,'',button('print',t('Print','打印'),'printer'))+`<div class="row wrap spaced-bottom">${sheetNames().map(([id,n])=>link('cheats/'+id,n,'','btn '+(id===key?'primary':''))).join('')}</div>`+filterable(list,arr=>`<div class="sheet spaced">${arr.map(a=>`<div><strong>${a.path?link(a.path,esc(t(a.title))):t(a.title)}</strong><code>${esc(a.syntax||a.git||t(a.desc))}</code></div>`).join('')}</div>`)
}
const savedPalettes=load('palettes',[])
let selectedColor=load('color','#8265ee'),bgColor=load('bgColor','#ffffff')
const rgb=h=>h.slice(1).match(/../g).map(v=>parseInt(v,16))
function hsl(h){
 let [r,g,b]=rgb(h).map(x=>x/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,l=(mx+mn)/2
 const hue=!d?0:mx===r?(g-b)/d:mx===g?(b-r)/d+2:(r-g)/d+4
 return [(hue*60+360)%360,d?100*d/(1-Math.abs(2*l-1)):0,100*l]
}
function hex(h,s,l){
 l/=100;let a=s/100*Math.min(l,1-l)
 return '#'+[0,8,4].map(n=>{let k=(n+h/30+12)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')}).join('')
}
function luminance(h){return rgb(h).map(x=>x/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4).reduce((n,x,i)=>n+x*[.2126,.7152,.0722][i],0)}
const contrast=(a,b)=>(Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05)
function colorsView(){
 mount=()=>{
  const update=()=>{
   const [h,s,l]=hsl(selectedColor),ratio=contrast(selectedColor,bgColor)
   const palettes=[[t('Complementary','互补色'),[selectedColor,hex(h+180,s,l)]],[t('Analogous','邻近色'),[-60,-30,0,30,60].map(i=>hex(h+i,s,l))],[t('Monochromatic','单色系'),[18,34,50,68,85].map(i=>hex(h,s,i))]]
   function swatches(arr){return `<div class="swatches">${arr.map(c=>button('color:'+c,c,'','',`style="background:${c};color:${luminance(c)>.18?'black':'white'}"`)).join('')}</div>`}
   $('#palette').innerHTML=`<code>${selectedColor}　rgb(${rgb(selectedColor).join(', ')})　hsl(${Math.round(h)} ${Math.round(s)}% ${Math.round(l)}%)</code>
   <div class="panel pad" style="color:${selectedColor};background:${bgColor}">Aa · ${t('Contrast','对比度')} ${ratio.toFixed(2)}:1 · ${ratio>=4.5?t('AA normal text','AA 正常文本'):ratio>=3?t('AA large text only','仅大号文字达到 AA'):t('Low contrast','对比度不足')}</div>
   ${palettes.map(([name,colors])=>`<div><div class="section-title"><h3>${name}</h3>${button('palette:'+colors.join(','),t('Save','保存'),'bookmark')}</div>${swatches(colors)}</div>`).join('')}
   <h2>${t('Saved palettes','已保存的配色')}</h2>${savedPalettes.map((arr,i)=>`<div class="row">${swatches(arr)}${ib('forget:'+i,t('Delete','删除'),'trash-2')}</div>`).join('')}`;icons()
  }
  $('#color').oninput=e=>{selectedColor=e.target.value;$('#hex').value=selectedColor;save('color',selectedColor);update()}
  $('#bg').oninput=e=>{bgColor=e.target.value;save('bgColor',bgColor);update()}
  $('#hex').onchange=e=>{const v=e.target.value.trim()
   if(CSS.supports('color',v)){let ctx=document.createElement('canvas').getContext('2d');ctx.fillStyle=v;if(/^#[\da-f]{6}$/i.test(ctx.fillStyle)){ $('#color').value=ctx.fillStyle;$('#color').dispatchEvent(new Event('input'));return }}
   toast(t('Enter an opaque HEX, RGB or HSL color.','请输入不透明的 HEX、RGB 或 HSL 颜色。'))}
  update()
 }
 return pageHead(label('colors'))+`<div class="stack"><div class="row wrap"><input id="color" type="color" aria-label="${t('Color','颜色')}" value="${selectedColor}"><input id="hex" aria-label="HEX RGB HSL" value="${selectedColor}"><label class="row">${t('Background','背景')} <input id="bg" type="color" value="${bgColor}"></label></div><div class="stack" id="palette"></div></div>`
}
let fontDemo=load('font',{text:'A quick brown fox · 学习与创造',size:32,weight:500,line:1.5,spacing:0})
function fontsView(){
 mount=()=>{
 const redraw=()=>{
  save('font',fontDemo)
  $('#specimens').innerHTML=['system-ui','Arial','Georgia','Trebuchet MS','Verdana','Times New Roman','Courier New','Consolas','Microsoft YaHei','serif','sans-serif','monospace'].map(f=>{
   const css='font-family: '+(f.includes(' ')?'"'+f+'"':f)+'; font-size: '+fontDemo.size+'px; font-weight: '+fontDemo.weight+'; line-height: '+fontDemo.line+'; letter-spacing: '+fontDemo.spacing+'px;'
   return `<section class="panel pad stack"><h3>${f}</h3><div style="${esc(css)}">${esc(fontDemo.text)}</div><pre>${esc(css)}</pre></section>`
  }).join('')
 }
 $$('[data-font]').forEach(n=>n.oninput=()=>{fontDemo[n.dataset.font]=n.type==='range'?+n.value:n.value;redraw()});redraw()
 }
 return pageHead(label('fonts'),t('Samples use locally installed fonts. Unavailable families fall back to browser defaults.','示例使用本机字体，缺少的字体会回退到浏览器默认字体。'))+`<div class="stack"><input data-font="text" aria-label="${t('Sample','示例')}" value="${esc(fontDemo.text)}"><div class="row wrap">${[['size',t('Size','字号'),12,80,1],['weight',t('Weight','字重'),100,900,100],['line',t('Line height','行高'),.9,2.5,.1],['spacing',t('Spacing','字距'),-2,8,.5]].map(([k,n,min,max,step])=>`<label>${n} <input type="range" data-font="${k}" min="${min}" max="${max}" step="${step}" value="${fontDemo[k]}"></label>`).join('')}</div><div class="stack" id="specimens"></div></div>`
}
let practiceIndex=0
function trainerView(){
 let item=shortcuts[practiceIndex],combo=item[prefs.os]
 mount=()=>{
 const practice=$('#practice')
 practice.onkeydown=e=>{
 if(['Control','Shift','Meta','Alt'].includes(e.key))return
 if(e.key==='Escape'){practice.blur();return}
 e.preventDefault()
 const hit=[e.ctrlKey?'Ctrl':'',e.metaKey?'Meta':'',e.shiftKey?'Shift':'',e.altKey?'Alt':'',e.key.length===1?e.key.toUpperCase():e.key].filter(Boolean).join('+')
 if(hit===combo){practiceIndex=(practiceIndex+1)%shortcuts.length;render(true);$('#practice').focus();toast(t('Correct!','正确！'))}
 else $('#feedback').textContent=t('Try again. You pressed ','再试一次。你按下了 ')+hit
 }
 }
 return pageHead(label('shortcuts'),t('Focus the practice area. Press Escape to leave it. Some combinations are reserved by your browser.','聚焦练习区后按快捷键，按 Esc 离开。部分按键由浏览器保留。'))+
 `<div class="stack"><div class="row">${['win','mac'].map((k,i)=>button('os:'+k,i?'macOS':'Windows','',prefs.os===k?'primary':'')).join('')}</div>
 <div class="panel pad stack" id="practice" tabindex="0"><small>${practiceIndex+1} / ${shortcuts.length}</small><h2>${t(item.title)}</h2><div class="row">${combo.replace('Meta','⌘').split('+').map(k=>'<kbd>'+k+'</kbd>').join('')}</div><p id="feedback">${t('Click here and press the keys.','点击此处并按下组合键。')}</p></div><div>${button('next',t('Skip','跳过'),'skip-forward')}</div></div>`
}
const prefSelect=(key,name,values)=>`<label class="setting">${name}<select data-pref="${key}">${options(values,prefs[key])}</select></label>`
function editorSettings(){return `<div class="stack">${prefSelect('editor',t('Editor theme','编辑器主题'),[['auto',t('Match app','跟随应用')],['default',t('Light','浅色')],['material-darker',t('Dark','深色')]])}
 ${prefSelect('size',t('Font size','字号'),[12,13,14,15,16,17,18,20,22,24])}
 ${prefSelect('delay',t('Preview delay (ms)','预览延迟（毫秒）'),[100,250,450,800,1500,3000])}
 ${['auto','hints'].map((key,i)=>`<label class="setting">${i?t('Syntax autocomplete','语法自动补全'):t('Auto-run code','自动运行')}<input type="checkbox" data-pref="${key}" ${prefs[key]?'checked':''}></label>`).join('')}</div>`}
function bindSettings(el){
 $$('[data-pref]',el).forEach(n=>n.onchange=()=>{
 const key=n.dataset.pref;prefs[key]=n.type==='checkbox'?n.checked:typeof prefs[key]==='number'?+n.value:n.value;persist()
 if(modal.open){if(cm){cm.setOption('theme',editorTheme());cm.getWrapperElement().style.fontSize=prefs.size+'px';cm.refresh();$('#auto').checked=prefs.auto}}
 else render(true)
 })
}
function settingsView(){
 mount=()=>bindSettings(main)
 return pageHead(label('settings'))+`<div class="stack"><div class="panel pad stack"><h2>${t('Appearance & reading','外观与阅读')}</h2>${prefSelect('lang',t('Language','语言'),[['en','English'],['zh','简体中文']])}${prefSelect('theme',t('Theme','主题'),[['light',t('Light','浅色')],['dark',t('Dark','深色')]])}${prefSelect('level',t('Explanation level','讲解层级'),levels().map((n,i)=>[i+1,n]))}</div><div class="panel pad stack"><h2>${label('playground')}</h2>${editorSettings()}</div><div class="panel pad">${button('github',account?t('GitHub account','GitHub 账户'):t('Connect GitHub','连接 GitHub'),'github')}</div></div>`
}
const toolActions={
 print:()=>window.print(),color:c=>{selectedColor=c;save('color',c);render(true)},
 palette:s=>{savedPalettes.push(s.split(','));save('palettes',savedPalettes);render(true)},
 forget:i=>{if(confirm(t('Remove this palette?','移除此配色吗？'))){savedPalettes.splice(i,1);save('palettes',savedPalettes);render(true)}},
 os:k=>{prefs.os=k;persist();render(true)},next:()=>{practiceIndex=(practiceIndex+1)%shortcuts.length;render(true)},
 scratch:()=>openFiles(starter(),t(currentArticle.title),{target:currentArticle.path}),
 node:i=>sendInspector('pick',i),hideNode:i=>sendInspector('hide',i),outline:()=>sendInspector('outline'),
 decl:s=>sendInspector('toggle',...s.split(':')),restartInspector:()=>render(true)
}

