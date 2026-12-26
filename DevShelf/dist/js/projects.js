let account=null,service=false
const projects=load('projects',[])
const getWork=()=>projects.find(p=>p.id===(sub||load('current',''))) 
const cleanPath=f=>!!f&&f.length<200&&!/[\x00-\x1f\\:*?"<>|]/.test(f)&&!f.split('/').some(s=>['','.','..','.git','__proto__','prototype','constructor'].includes(s))
const saveWork=()=>save('projects',projects)
function draft(name,files,more={}){
 const p={name,files:{...files},id:crypto.randomUUID?.()||Date.now().toString(36),modified:Date.now(),...more}
 projects.unshift(p);saveWork();save('current',p.id);return p
}
function openFiles(files,name,more){const p=draft(name,files,more);go('playground/'+p.id)}
function newProject(){ask(t('New project','新建项目'),t('Untitled','未命名')+' '+(projects.length+1),name=>openFiles(starter(),name),t('Start with empty HTML, CSS and JavaScript files.','从空白的 HTML、CSS 和 JavaScript 文件开始。'))}
function projectView(){
 return pageHead(label('projects'),t('Local drafts are saved in this browser. Commit connected projects to GitHub.','草稿保存在当前浏览器。已连接的项目可提交到 GitHub。'),button('github',esc(account?.login||'GitHub'),'github')+button('new',t('New project','新建项目'),'plus','primary'))+
 `<div class="stack">${account?button('repos',t('Open repository','打开仓库'),'folder-git-2'):''}${[...projects].sort((a,b)=>b.modified-a.modified).map(p=>`<article class="panel pad row wrap">${icon(p.repo?'github':'folder',24)}<div class="grow"><h3>${link('playground/'+p.id,esc(p.name))}</h3><small>${esc(p.repo?p.repo+' · '+p.branch:t('Local draft','本地草稿'))} · ${Object.keys(p.files).length} ${t('files','个文件')} · ${new Date(p.modified).toLocaleString(t('en','zh-CN'))}</small></div>${link('playground/'+p.id,t('Open','打开'),'','btn')}${ib('renameProject:'+p.id,t('Rename','重命名'),'pencil')}${ib('zip:'+p.id,'ZIP','download')}${ib('deleteProject:'+p.id,t('Delete local draft','删除本地草稿'),'trash-2')}</article>`).join('')||empty(t('No projects yet. Start a blank project or open an example in the playground.','还没有项目。可以新建空白项目，或在实验室中打开示例。'))}
 ${link('git/pages',t('Publish with GitHub Pages','通过 GitHub Pages 发布'),'book-open')}</div>`
}
function empty(msg){return `<div class="panel pad muted">${msg}</div>`}
function downloadZip(p){
 const zip=new JSZip()
 for(const [path,text] of Object.entries(p.files)){
  let body=text
  if(path==='index.html'&&!p.repo){
   let css=Object.keys(p.files).filter(f=>f.endsWith('.css')).map(f=>'<link rel="stylesheet" href="'+esc(f)+'">').join('\n')
   if(css&&!/<link[^>]+stylesheet/i.test(body))body=/<\/head>/i.test(body)?body.replace(/<\/head>/i,css+'</head>'):css+'\n'+body
   if('script.js' in p.files&&!/<script[^>]+src=/i.test(body)){
    const tag='<script '+(/^\s*import /m.test(p.files['script.js'])?'type="module" ':'')+'src="script.js"></script>'
    body=/<\/body>/i.test(body)?body.replace(/<\/body>/i,tag+'</body>'):body+'\n'+tag
   }
  }
  zip.file(path,body)
 }
 zip.generateAsync({type:'blob'}).then(blob=>{const a=document.createElement('a');a.download=p.name.replace(/[^\w\u4e00-\u9fff.-]/g,'-')+'.zip';a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)})
}
async function api(op,data={}){
 const r=await fetch('/api/'+op,{method:'POST',headers:{'Content-Type':'application/json','X-DevShelf':'1'},body:JSON.stringify(data)})
 if(!r.ok)throw Error(({409:t('Remote branch changed. Reopen it and compare your local draft before retrying.','远程分支已更新。请重新打开，对比本地草稿后重试。'),401:t('Please sign in again.','请重新登录。'),403:t('Check the app’s repository permissions.','请检查应用的仓库权限。'),413:t('Project exceeds the text editor limit.','项目超过文本编辑器的大小限制。'),422:t('Check the name, branch or commit contents.','请检查名称、分支或提交内容。')})[r.status]||t('GitHub request failed. Check access and connection.','GitHub 请求失败，请检查权限和网络。'))
 return r.json()
}
async function checkAccount(){
 if(location.protocol==='file:'||!['localhost','127.0.0.1'].includes(location.hostname)&&!document.querySelector('meta[name="devshelf-service"]'))return
 try{let info=await api('status');service=info.configured;account=info.user;if(account)$('#top .account span').textContent=account.login}catch{}
}
function githubDialog(){
 let body=account?`<p>${esc(account.login)}</p>${button('repos',t('Open repository','打开仓库'),'folder-git-2')}${account.canCreate?button('createRepo',t('Create private repository','创建私有仓库'),'plus'):''}${button('logout',t('Disconnect','断开连接'),'log-out')}`:
 service?`<a class="btn primary" href="/auth/start">${icon('github')}${t('Sign in with GitHub','用 GitHub 登录')}</a>`:
 `<p>${t('GitHub sync needs the included Node service and your GitHub App configuration. This static preview supports local drafts and ZIP export.','GitHub 同步需要随附的 Node 服务和你的 GitHub App 配置。此静态预览支持本地草稿和 ZIP 导出。')}</p><pre>npm start</pre><p>${t('See the source README for setup. Never paste a token into the editor.','配置步骤见源码 README。请勿在编辑器中粘贴令牌。')}</p>${link('projects',label('projects'),'folder','btn')}`
 showDialog('GitHub',`<div class="stack">${body}${link('git/pages',t('GitHub Pages guide','GitHub Pages 指南'),'book-open')}</div>`)
}
const withApi=fn=>async(...args)=>{try{await fn(...args)}catch(e){showDialog('GitHub',`<p>${esc(e.message)}</p>`)}}
let repositories=[],branches=[],historyRows=[],targetDraft
async function openRepo(repo,branch,rev){
 const data=await api('read',{repo,branch,rev})
 if(data.excluded&&!confirm(t('Some files cannot be edited here. Continue with the supported text files? Excluded files will stay on GitHub.','部分文件不支持编辑。是否继续打开文本文件？其他文件将在 GitHub 上保留。')))return
 const files={...data.files}
 if(!rev&&!Object.keys(files).length)Object.assign(files,starter())
 const previous=projects.find(p=>p.repo===repo&&p.branch===branch)
 if(previous&&rev){
  if(!Object.keys(files).length)throw Error(t("No editable files in this revision.","此版本没有可编辑的文件。"))
  if(!confirm(t('Replace the current working files with this revision? A backup draft will be kept.','用此版本替换工作文件吗？将保留备份草稿。')))return
  const p=targetDraft
  draft(p.name+' (backup)',p.files);p.files=files;p.modified=Date.now();delete p.tab;saveWork();render();return
 }
 if(targetDraft&&!targetDraft.repo){
  const p=targetDraft
  if(!confirm(t('Link this draft? Files with the same path will use your draft locally. Review differences before committing.','要连接此草稿吗？本地同名文件将使用草稿版本，提交前请查看差异。')))return
  Object.assign(p,{repo,branch,base:data.files,head:data.head,files:{...files,...p.files}})
  saveWork();render();return
 }
 openFiles(files,repo.split('/')[1],{repo,branch,base:{...data.files},head:data.head})
}
function changes(p){
 return [...new Set([...Object.keys(p.base||{}),...Object.keys(p.files)])].filter(k=>p.files[k]!==p.base?.[k])
}
function changeView(p){
 const list=changes(p)
 return list.map(k=>`<h3>${esc(k)}</h3><pre>${Diff.diffLines(p.base[k]||'',p.files[k]||'',{timeout:200})?.map(part=>`<span class="${part.added?'added':part.removed?'error':''}">${esc(part.value.split('\n').map(l=>(part.added?'+ ':part.removed?'- ':'  ')+l).join('\n'))}</span>`).join('')||esc(p.files[k])}</pre>`).join('')
}
const projectActions={
 renameProject:id=>{const p=projects.find(x=>x.id===id);ask(t('Project name','项目名'),p.name,name=>{p.name=name;saveWork();render(true)})},
 deleteProject:id=>{if(confirm(t('Delete this local draft permanently?','永久删除本地草稿吗？'))){projects.splice(projects.findIndex(p=>p.id===id),1);saveWork();render(true)}},
 zip:id=>downloadZip(projects.find(p=>p.id===id)||getWork()),
 logout:withApi(async()=>{await api('logout');account=null;render()}),
 createRepo:()=>ask(t('Private repository name','私有仓库名'),'',withApi(async name=>{const repo=await api('create',{name});targetDraft=route==='playground'&&!getWork()?.repo?getWork():null;await openRepo(repo.full_name,repo.default_branch)})),
 repos:withApi(async()=>{targetDraft=route==='playground'?getWork():null;repositories=await api('repos');showDialog(t('Repositories','仓库'),(account.canCreate?button('createRepo',t('New private repository','新建私有仓库'),'plus'):'')+repositories.map((r,i)=>button('repository:'+i,esc(r.full_name),'folder','choice')).join(''))}),
 repository:withApi(async i=>{const r=repositories[i];await openRepo(r.full_name,r.default_branch)}),
 sync:()=>{const p=getWork();if(!account)return githubDialog();if(!p.repo)return githubDialog()
 showDialog(esc(p.repo),`<div class="stack"><p>${esc(p.branch)} · ${changes(p).length} ${t('changed files','个文件有改动')}</p>${button('branches',t('Switch branch','切换分支'),'git-branch')}${button('history',t('Commit history','提交历史'),'history')}${changes(p).length?button('diff',t('Review & commit','查看并提交'),'git-commit-horizontal','primary'):''}</div>`)},
 branches:withApi(async()=>{branches=await api('branches',{repo:getWork().repo});showDialog(t('Open branch as a draft','打开分支为草稿'),branches.map((b,i)=>button('branch:'+i,esc(b.name),'git-branch','choice')).join(''))}),
 branch:withApi(i=>{targetDraft=getWork();return openRepo(targetDraft.repo,branches[i].name)}),
 history:withApi(async()=>{const {repo,branch}=getWork();historyRows=await api('history',{repo,branch});showDialog(t('Restore revision to draft','将版本恢复到草稿'),historyRows.map((c,i)=>button('restore:'+i,esc(c.sha.slice(0,7)+' '+c.commit.message),'history','choice')).join(''))}),
 restore:withApi(i=>{targetDraft=getWork();return openRepo(targetDraft.repo,targetDraft.branch,historyRows[i].sha)}),
 diff:()=>{const p=getWork();showDialog(t('Compare files','比较文件'),`<div class="stack">${changeView(p)}<input id="message" placeholder="${t('Commit message','提交说明')}">${button('commit',t('Commit to GitHub','提交到 GitHub'),'github','primary')}</div>`,true)},
 commit:withApi(async()=>{const p=getWork(),message=$('#message').value.trim();if(!message)return $('#message').focus()
 if(!confirm(t('Commit the reviewed changes, including replacements and deletions, to ','确认提交所有已查看的更改（包括覆盖和删除）至 ')+p.repo+' / '+p.branch+'?'))return
 const {repo,branch,head}=p,snapshot={...p.files}
 const data=await api('commit',{repo,branch,head,message,changes:changes(p).map(path=>({path,text:snapshot[path]??null}))})
 p.base=snapshot;p.head=data.head;saveWork();modal.close();toast(t('Commit saved','已提交'))})
}


