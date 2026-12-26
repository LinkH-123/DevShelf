// Narrow broker for text-only learning repositories. No caller-supplied network targets.
export function reject(status=400){throw Object.assign(new Error('Request refused'),{status})}
export const safePath=p=>typeof p==='string'&&p.length<200&&!/[\x00-\x1f\\:*?"<>|]/.test(p)&&!p.split('/').some(part=>['','.','..','.git','.github','__proto__','prototype','constructor','node_modules'].includes(part.toLowerCase()))&&/(\.(html?|css|m?js|json|md|txt|svg)|(^|\/)\.(gitignore|gitkeep|nojekyll))$/i.test(p)
export async function github(token,path,body){
 const r=await fetch('https://api.github.com'+path,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','Content-Type':'application/json','User-Agent':'DevShelf'},body:body?JSON.stringify(body):undefined,redirect:'error',signal:AbortSignal.timeout(15000)})
 if(!r.ok)reject([401,403,404,409,422].includes(r.status)?r.status:502)
 return r.json()
}
const oid=s=>typeof s==='string'&&/^[\da-f]{40}$/.test(s)
export async function operate(request,op,input,canCreate=false){
 const {repo,branch,head,rev,message,changes,name}=input
 if(op==='repos'){
  const repos=await request('/user/repos?per_page=100&sort=updated')
  return repos.map(({full_name,default_branch})=>({full_name,default_branch}))
 }
 if(op==='create'){
  if(!canCreate)reject(403)
  if(typeof name!=='string'||!/^[a-zA-Z0-9_-][a-zA-Z0-9_.-]{0,99}$/.test(name))reject()
  const {full_name,default_branch}=await request('/user/repos',{name,private:true,auto_init:true})
  return {full_name,default_branch}
 }
 if(typeof repo!=='string'||!/^[-\w]+\/[-\w.]+$/.test(repo)||repo.includes('..')||repo.endsWith('/.'))reject()
 const root='/repos/'+repo
 if(op==='branches')return (await request(root+'/branches?per_page=100')).map(({name})=>({name}))
 if(typeof branch!=='string'||!/^[\p{L}\p{N}_.\/-]{1,200}$/u.test(branch)||branch.includes('..'))reject()
 const b=encodeURIComponent(branch)
 if(op==='history')return (await request(root+'/commits?per_page=60&sha='+b)).map(({sha,commit})=>({sha,commit:{message:commit.message}}))
 if(op==='read'){
  if(rev&&!oid(rev))reject()
  const commit=await request(root+'/commits/'+(rev||b))
  const tree=await request(root+'/git/trees/'+commit.commit.tree.sha+'?recursive=1')
  const paths=tree.tree.filter(f=>f.type==='blob'&&/^100/.test(f.mode)&&safePath(f.path))
  if(tree.truncated||paths.length>80||paths.reduce((n,f)=>n+f.size,0)>750000)reject(413)
  const files=Object.create(null)
  for(let i=0;i<paths.length;i+=5)await Promise.all(paths.slice(i,i+5).map(async f=>{
   const data=await request(root+'/git/blobs/'+f.sha)
   if(data.encoding!=='base64')reject(422)
   files[f.path]=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(Buffer.from(data.content,'base64'))
  }))
  return {head:commit.sha,files,excluded:tree.tree.filter(f=>f.type!=='tree').length-paths.length}
 }
 if(op==='commit'){
  if(!oid(head)||!Array.isArray(changes)||!changes.length||changes.length>160||typeof message!=='string'||!message.trim()||message.length>1000)reject()
  const additions=[],deletions=[]
  for(const {path,text} of changes){
   if(!safePath(path))reject(422)
   if(text===null)deletions.push({path})
   else if(typeof text==='string')additions.push({path,contents:Buffer.from(text).toString('base64')})
   else reject()
  }
  const current=await request(root+'/commits/'+b)
  if(current.sha!==head)reject(409)
  const query='mutation Publish($input:CreateCommitOnBranchInput!){createCommitOnBranch(input:$input){commit{oid}}}'
  const data=await request('/graphql',{query,variables:{input:{branch:{repositoryNameWithOwner:repo,branchName:branch},expectedHeadOid:head,message:{headline:message.trim()},fileChanges:{additions,deletions}}}})
  if(data.errors?.length||!data.data?.createCommitOnBranch?.commit?.oid){
   if((await request(root+'/commits/'+b)).sha!==head)reject(409)
   reject(422)
  }
  return {head:data.data.createCommitOnBranch.commit.oid}
 }
 reject(404)
}

