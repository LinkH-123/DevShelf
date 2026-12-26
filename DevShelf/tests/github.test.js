import test from 'node:test'
import assert from 'node:assert/strict'
import {service} from '../server/start.js'
import {operate,safePath} from '../server/github.js'
import {once} from 'node:events'
import {createHash} from 'node:crypto'
const head='a'.repeat(40),repo='owner/learn',branch='main',base={repo,branch,head,message:'Write a heading',changes:[{path:'index.html',text:'<h1>Hello</h1>'},{path:'old.css',text:null}]}
test('Untrusted paths and off-scope writes are rejected',async()=>{
 for(const path of ['../.env','a/../b.js','.git/index.js','.github/workflows/c.yml','node_modules/t.js','app.exe'])assert.equal(safePath(path),false)
 await assert.rejects(operate(()=>assert.fail(),'create',{name:'sample'}),{status:403})
 await assert.rejects(operate(()=>assert.fail(),'commit',{...base,repo:'owner/../bad'}),{status:400})
})
test('A stale branch prevents all mutation',async()=>{
 let calls=0
 await assert.rejects(operate(async p=>{calls++;assert(!p.includes('graphql'));return {sha:'b'.repeat(40)}},'commit',base),{status:409})
 assert.equal(calls,1)
})
test('An atomic commit binds expected head and includes adds and deletes',async()=>{
 const answer=await operate(async (path,body)=>{
  if(!body)return {sha:head}
  assert.equal(path,'/graphql');const {input}=body.variables
  assert.equal(input.expectedHeadOid,head)
  assert.equal(input.fileChanges.deletions[0].path,'old.css')
  assert.equal(Buffer.from(input.fileChanges.additions[0].contents,'base64').toString(),base.changes[0].text)
  return {data:{createCommitOnBranch:{commit:{oid:'next'}}}}
 },'commit',base)
 assert.equal(answer.head,'next')
})
test('Reads a repository snapshot and leaves binary data outside the editable tree',async()=>{
 const data=await operate(async path=>path.includes('/commits/')?{sha:head,commit:{tree:{sha:'tree'}}}:path.includes('/trees/')?{tree:['index.html','app.js','image.png'].map(path=>({path,type:'blob',mode:'100644',sha:'file',size:5}))}:{encoding:'base64',content:Buffer.from('hello').toString('base64')},'read',{repo,branch})
 assert.deepEqual(Object.keys(data.files).sort(),['app.js','index.html'])
 assert.equal(data.excluded,1)
})
test('HTTP login fixture checks state, PKCE, session secrecy, same-origin writes and logout',async t=>{
 const env={PUBLIC_ORIGIN:'http://127.0.0.1:4180',GITHUB_LOGIN:'learner',GITHUB_CLIENT_ID:'test-client',GITHUB_CLIENT_SECRET:'fixture-secret'}
 let challenge
 const server=service(env,async(token,path)=>{assert.equal(token,'fixture-token');assert.equal(path,'/user');return {login:'learner'}},async(url,options)=>{
  assert.equal(createHash('sha256').update(options.body.get('code_verifier')).digest('base64url'),challenge)
  return Response.json({access_token:'fixture-token'})
 })
 server.listen(0,'127.0.0.1');await once(server,'listening');t.after(()=>server.close())
 const origin='http://127.0.0.1:'+server.address().port
 const http=await import('node:http')
 const call=(path,cookie='',post=false,foreign=false)=>new Promise((resolve,reject)=>{
  const req=http.request(origin+path,{method:post?'POST':'GET',headers:{host:'127.0.0.1:4180',cookie,origin:foreign?'https://invalid.example':env.PUBLIC_ORIGIN,'content-type':'application/json','x-devshelf':'1'}},res=>{
   let body='';res.on('data',d=>body+=d);res.on('end',()=>resolve({code:res.statusCode,body,cookie:res.headers['set-cookie']?.[0],location:res.headers.location}))
  });req.on('error',reject);req.end(post?'{}':'')
 })
 const start=await call('/auth/start')
 assert.equal(start.code,302)
 const u=new URL(start.location);challenge=u.searchParams.get('code_challenge')
 const temp=start.cookie.split(';')[0]
 assert.equal((await call('/auth/callback?code=sample&state=wrong',temp)).code,403)
 const callback=await call('/auth/callback?code=sample&state='+u.searchParams.get('state'),temp)
 assert.match(callback.cookie,/HttpOnly/)
 const sid=callback.cookie.split(';')[0]
 const status=await call('/api/status',sid,true)
 assert.equal(JSON.parse(status.body).user.login,'learner')
 assert.doesNotMatch(status.body,/fixture/)
 assert.equal((await call('/api/commit',sid,true,true)).code,403)
 assert.equal((await call('/api/logout',sid,true)).code,200)
 assert.equal((await call('/api/repos',sid,true)).code,401)
 assert.equal((await call('/server/start.js')).code,404)
 assert.match((await call('/')).body,/devshelf-service/)
})

