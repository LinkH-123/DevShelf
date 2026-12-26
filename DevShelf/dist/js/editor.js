let cm,editorFile,docMap={},autoTimer,refreshCode=()=>{},selectedQuick='index.html',quickLabel=()=>{},labRun,device=load('device',{width:0,rotated:false}),panelSize=load('split',50)
const levels=()=>[t('Quick reference','快速参考'),t('Detailed','详细讲解'),t('Line by line','逐行解析')]
const editorTheme=()=>prefs.editor==='auto'?(dark()?'material-darker':'default'):prefs.editor
function makeEditor(el,files,initial,change,height){
 docMap=Object.create(null)
 cm=CodeMirror(el,{lineNumbers:true,lineWrapping:true,theme:editorTheme(),indentUnit:2,tabSize:2,autoCloseBrackets:true,autoCloseTags:true,matchBrackets:true,foldGutter:true,gutters:['CodeMirror-linenumbers','CodeMirror-foldgutter'],extraKeys:{'Ctrl-Space':'autocomplete','Ctrl-H':'replace','Cmd-Alt-F':'replace','Ctrl-Enter':()=>refreshCode(),'Cmd-Enter':()=>refreshCode(),Tab:c=>{if(c.somethingSelected())c.indentSelection('add');else c.replaceSelection('  ')},Esc:c=>c.getInputField().blur()}})
 cm.getWrapperElement().style.fontSize=prefs.size+'px'
 cm.setSize('100%',height)
 cm.on('change',c=>{files[editorFile]=c.getValue();change(editorFile)})
 cm.on('inputRead',(c,e)=>{if(prefs.hints&&/^[a-zA-Z.]$/.test(e.text[0])&&!c.state.completionActive)c.showHint({completeSingle:false})})
 function choose(file){editorFile=file;if(!docMap[file])docMap[file]=new CodeMirror.Doc(files[file]||'',mode(file));cm.swapDoc(docMap[file]);cm.refresh()}
 choose(initial)
 const observer=new ResizeObserver(()=>cm?.refresh());observer.observe(el)
 activeCleanup=()=>{clearTimeout(autoTimer);observer.disconnect();cm=null;refreshCode=()=>{}}
 return choose
}
function tabs(files,act){
 return Object.keys(files).map(f=>{
 const lang=f.split('.').pop()
 const lab=act==='quickTab'||act==='labTab'
 return button(act+':'+encodeURIComponent(f),(langs[lang]?badge(lang,15):'')+esc(lab&&Object.keys(files).length<=3?langs[lang]:f),'',editorFile===f?'active':'')
 }).join('')
}
function queueRun(force=false){clearTimeout(autoTimer);if(force||prefs.auto)autoTimer=setTimeout(refreshCode,prefs.delay)}
let chooseQuick,chooseLab,choosePlay
function mountQuick(){
 refreshCode=()=>runFrame($('#preview'),quick,{center:true})
 chooseQuick=makeEditor($('#qe'),quick,selectedQuick,()=>{save('quick',quick);queueRun(true)},195)
 quickLabel=()=>$('#quickTabs').innerHTML=tabs(quick,'quickTab');quickLabel();refreshCode()
}
function playView(){
 let p=getWork()
 if(!p){p=draft(t('Playground','练习'),starter());history.replaceState(null,'','#playground/'+p.id);sub=p.id}
 save('current',p.id)
 const original=gallery.find(a=>a.path===p.target||a.path+'/alt'===p.target)
 const target=p.target?.endsWith('/alt')&&original?variation(original):original
 mount=()=>mountPlay(p,target)
 return `<div class="workspace">
 <div class="page-head"><div class="row"><h1>${esc(p.name)}</h1>${ib('renameProject:'+p.id,t('Rename','重命名'),'pencil')}<small id="saved"></small></div>
 <div class="row wrap">${button('sync',p.repo?t('Changes','更改'):'GitHub','github')}${ib('zip:','ZIP','download')}${ib('full',t('Full screen','全屏'),'maximize')}${ib('editprefs',label('settings'),'settings-2')}${button('stop',t('Stop','停止'),'square')}${button('run',t('Run','运行'),'play','primary')}</div></div>
 <div id="split" class="panel" style="--split:${panelSize}%">
 <section class="edit-side"><div class="bar"><div class="row">${button('files',t('Files','文件'),'folder','plain')}${ib('addFile',t('New file','新建文件'),'file-plus-2')}${ib('addFolder',t('New folder','新建文件夹'),'folder-plus')}</div><div class="row">${[['undo','undo-2','Undo','撤销'],['redo','redo-2','Redo','重做'],['find','search','Find','查找'],['replace','replace','Replace','替换']].map(([a,ic,en,cn])=>ib('cmd:'+a,t(en,cn),ic)).join('')}</div></div><div class="tabs" id="filetabs"></div><div id="editor"></div></section>
 <div id="resize" role="separator" aria-label="${t('Resize editor','调整编辑器宽度')}" tabindex="0"></div>
 <section class="preview-side"><div class="bar wrap"><div class="row"><select id="device" aria-label="${t('Device width','设备宽度')}">${options([[0,t('Fit panel','适应面板')],[375,'375 · '+t('Phone','小屏手机')],[430,'430 · '+t('Phone','大屏手机')],[768,'768 · '+t('Tablet','平板')],[1366,'1366 · '+t('Laptop','笔记本')],[1920,'1920 · '+t('Desktop','桌面')],[-1,t('Custom','自定义')]],device.custom?-1:device.width)}</select><input type="number" min="160" max="4000" id="width" aria-label="px" value="${device.width||480}" ${device.custom?'':'hidden'}></div><div class="row">${ib('rotate',t('Rotate','旋转'),'rotate-cw')}${ib('inspect',label('inspector'),'scan-search')}<label class="row"><input type="checkbox" id="auto" ${prefs.auto?'checked':''}>${t('Auto','自动')}</label></div></div>
 ${target?`<div class="bar">${t('Target design · recreate it from scratch','目标设计 · 从零开始重建')}</div>${frame('target')}`:''}
 <div id="viewport">${frame()}</div>
 </section></div>
 <div class="panel console"><div class="bar"><span class="row">${icon('terminal')} ${t('Console','控制台')}</span>${ib('clear',t('Clear','清空'),'eraser')}</div><div id="logs" aria-live="polite"></div></div></div>`
}
function resizePreview(){
 const holder=$('#viewport'),el=$('#preview')
 if(!holder)return
 const w=device.width||holder.clientWidth
 let h=({375:812,430:932,768:1024,1366:768,1920:1080})[w]||holder.clientHeight
 let [x,y]=device.rotated?[h,w]:[w,h]
 const ratio=Math.min(1,holder.clientWidth/x,holder.clientHeight/y)
 Object.assign(el.style,{width:x+'px',height:y+'px',transform:'scale('+ratio+')'})
 el.title=x+' × '+y
 save('device',device)
}
function mountPlay(p,target){
 let saved=()=>{p.modified=Date.now();p.tab=editorFile;$('#saved').textContent=saveWork()?t('Saved locally','已保存到本地'):t('Save failed','保存失败')}
 let initial=Object.hasOwn(p.files,p.tab)?p.tab:Object.hasOwn(p.files,'index.html')?'index.html':Object.keys(p.files)[0]
 choosePlay=makeEditor($('#editor'),p.files,initial,()=>{saved();queueRun()},'100%')
 playTabs()
 const ob=new ResizeObserver(resizePreview);ob.observe($('#viewport'))
 const old=activeCleanup;activeCleanup=()=>{old();ob.disconnect()}
 $('#auto').onchange=e=>{prefs.auto=e.target.checked;persist();if(prefs.auto)refreshCode();else clearTimeout(autoTimer)}
 $('#device').onchange=e=>{device.custom=+e.target.value===-1;$('#width').hidden=!device.custom;device.width=device.custom?Number($('#width').value):+e.target.value;resizePreview()}
 $('#width').oninput=e=>{device.width=Math.max(160,Math.min(4000,+e.target.value));resizePreview()}
 const handle=$('#resize')
 const split=n=>{panelSize=Math.max(25,Math.min(75,n));$('#split').style.setProperty('--split',panelSize+'%');save('split',panelSize)}
 handle.onkeydown=e=>{if(e.key.startsWith('Arrow'))split(panelSize+(e.key==='ArrowRight'?3:-3))}
 handle.onpointerdown=e=>{handle.setPointerCapture(e.pointerId);handle.onpointermove=e=>{const b=$('#split').getBoundingClientRect();split((e.clientX-b.left)/b.width*100)}}
 handle.onlostpointercapture=()=>handle.onpointermove=null
 refreshCode=()=>{
  clearTimeout(autoTimer);$('#logs').innerHTML=''
  for(const doc of Object.values(docMap))doc.eachLine(line=>{if(line.bgClass)doc.removeLineClass(line,'background','cm-error-line')})
  runFrame($('#preview'),p.files,{entry:p.entry,report:(f,n,msg)=>{
    if(!docMap[f])docMap[f]=new CodeMirror.Doc(p.files[f],mode(f))
    docMap[f].addLineClass(n-1,'background','cm-error-line')
    logMessage('error',f+':'+n+' '+msg+' · '+t('Check brackets, quotes and spelling.','请检查括号、引号和拼写。'))
  }})
 }
 if(target)runFrame($('#target'),filesFor(target))
 refreshCode()
}
function playTabs(){const node=$('#filetabs');node.innerHTML=tabs(getWork().files,'tab');$('.active',node)?.scrollIntoView({block:'nearest',inline:'nearest'})}
function fileManager(){const p=getWork();showDialog(t('Project files','项目文件'),`<div class="stack">${Object.keys(p.files).map((f,i)=>`<div class="row">${button('tab:'+encodeURIComponent(f),esc(f),'file','choice grow')}${f.endsWith('.html')?ib('entry:'+i,t('Use as preview entry','设为预览入口'),'play'):''}${ib('renameFile:'+i,t('Rename','重命名'),'pencil')}${ib('delFile:'+i,t('Delete','删除'),'trash-2')}</div>`).join('')}${button('addFile',t('New file','新建文件'),'plus')}</div>`)}
function changeFile(i,folder=false){
 let p=getWork(),old=Object.keys(p.files)[i]
 ask(folder?t('Folder name','文件夹名'):t('File path','文件路径'),old||'',name=>{
 if(folder)name+='/.gitkeep'
 if(!cleanPath(name)||Object.hasOwn(p.files,name))return toast(t('Invalid or duplicate path','路径无效或重复'))
 p.files[name]=old?p.files[old]:''
 if(old){delete p.files[old];if(p.entry===old)p.entry=name}
 p.tab=name;saveWork();render(true)
 },folder?t('A .gitkeep file will preserve this folder.','通过 .gitkeep 保留此目录。'):t('Use / for folders, for example scripts/main.js','用 / 分隔目录，例如 scripts/main.js'))
}
const editorActions={
 quickTab:f=>{selectedQuick=decodeURIComponent(f);chooseQuick(selectedQuick);quickLabel()},
 quickrun:()=>refreshCode(),full:()=>document.body.classList.toggle('fullscreen'),
 tab:f=>{modal.close();choosePlay(decodeURIComponent(f));getWork().tab=editorFile;saveWork();playTabs()},
 run:()=>refreshCode(),stop:()=>{clearTimeout(autoTimer);$('#preview').srcdoc='';$('#auto').checked=prefs.auto=false;persist();logMessage('info',t('Stopped. Auto-run is off.','已停止。自动运行已关闭。'))},
 clear:()=>$('#logs').innerHTML='',rotate:()=>{device.rotated=!device.rotated;resizePreview()},
 files:fileManager,addFile:()=>changeFile(),addFolder:()=>changeFile(undefined,true),renameFile:i=>changeFile(i),
 entry:i=>{const p=getWork();p.entry=Object.keys(p.files)[i];saveWork();modal.close();refreshCode()},
 delFile:i=>{let p=getWork(),keys=Object.keys(p.files);if(keys.length===1)return alert(t('Keep at least one file.','请至少保留一个文件。'));if(confirm(t('Delete ','删除 ')+keys[i]+'?')){delete p.files[keys[i]];if(p.entry===keys[i])delete p.entry;p.tab=Object.keys(p.files)[0];saveWork();render(true)}},
 cmd:k=>{cm.focus();cm.execCommand(k)},inspect:()=>go('inspector/project/'+getWork().id),editprefs:()=>{showDialog(label('settings'),editorSettings());bindSettings(modal)}
}


