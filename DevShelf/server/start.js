import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {resolve,extname,sep} from 'node:path'
import {randomBytes,createHash} from 'node:crypto'
import {operate,github,reject} from './github.js'

const random=()=>randomBytes(32).toString('base64url')
const root=fileURLToPath(new URL('../dist/',import.meta.url))
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.txt':'text/plain'}
export function service(env,request=github,exchange=fetch){
 const port=Number(env.PORT||4180),origin=new URL(env.PUBLIC_ORIGIN||'http://127.0.0.1:'+port)
 const secure=origin.protocol==='https:'
 if(!secure&&!['127.0.0.1','localhost'].includes(origin.hostname))throw Error('HTTPS required')
 const client=env.GITHUB_CLIENT_ID,secret=env.GITHUB_CLIENT_SECRET,owner=env.GITHUB_LOGIN
 const configured=!!(client&&secret&&owner),canCreate=env.ENABLE_REPO_CREATION==='true'
 const sessions=new Map()
 const callback=origin.origin+'/auth/callback'
 const server=createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('Referrer-Policy','no-referrer')
  res.setHeader('X-Frame-Options','DENY')
  res.setHeader('Cache-Control','no-store')
  const cookie=(value,seconds)=>res.setHeader('Set-Cookie','devshelf='+value+'; Path=/; Max-Age='+seconds+'; HttpOnly; SameSite=Lax'+(secure?'; Secure':''))
  const redirect=to=>{res.writeHead(302,{Location:to});res.end()}
  const json=data=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(data))}
  try{
   if(req.headers.host!==origin.host)reject(403)
   const u=new URL(req.url,origin),path=u.pathname
   if(u.origin!==origin.origin)reject()
   const sid=req.headers.cookie?.match(/(?:^|; *)devshelf=([\w-]+)/)?.[1]
   for(const [k,v] of sessions)if(v.expires<Date.now())sessions.delete(k)
   const current=sessions.get(sid)
   if(path==='/auth/start'&&configured&&req.method==='GET'){
    if(sessions.size>150)reject(429)
    const id=random(),state=random(),verifier=random()
    sessions.set(id,{state,verifier,expires:Date.now()+600000})
    cookie(id,600)
    return redirect('https://github.com/login/oauth/authorize?'+new URLSearchParams({client_id:client,redirect_uri:callback,state,code_challenge:createHash('sha256').update(verifier).digest('base64url'),code_challenge_method:'S256'}))
   }
   if(path==='/auth/callback'&&configured&&req.method==='GET'){
    const code=u.searchParams.get('code')
    if(!current?.state||!code||u.searchParams.get('state')!==current.state)reject(403)
    sessions.delete(sid)
    const r=await exchange('https://github.com/login/oauth/access_token',{method:'POST',headers:{accept:'application/json'},body:new URLSearchParams({client_id:client,client_secret:secret,code,redirect_uri:callback,code_verifier:current.verifier}),redirect:'error',signal:AbortSignal.timeout(15000)})
    const data=await r.json()
    if(!r.ok||!data.access_token)reject(401)
    const {login}=await request(data.access_token,'/user')
    if(login.toLowerCase()!==owner.toLowerCase())reject(403)
    const id=random(),seconds=Math.min(7200,data.expires_in||7200)
    sessions.set(id,{login,token:data.access_token,expires:Date.now()+1000*seconds})
    cookie(id,seconds)
    return redirect('/#projects')
   }
   if(path.startsWith('/api/')){
    if(req.method!=='POST'||req.headers.origin!==origin.origin||req.headers['x-devshelf']!=='1'||req.headers['content-type']!=='application/json')reject(403)
    let buf='',size=0
    req.setEncoding('utf8')
    for await(const chunk of req){size+=Buffer.byteLength(chunk);if(size>1500000)reject(413);buf+=chunk}
    const input=JSON.parse(buf||'{}')
    if(path==='/api/status')return json({configured,user:current?.token?{login:current.login,canCreate}:null})
    if(!current?.token)reject(401)
    if(path==='/api/logout'){sessions.delete(sid);cookie('',0);return json({})}
    return json(await operate((path,body)=>request(current.token,path,body),path.slice(5),input,canCreate))
   }
   if(req.method!=='GET'&&req.method!=='HEAD')reject(405)
   const file=resolve(root,'.'+(path==='/'?'/index.html':decodeURIComponent(path)))
   const type=mime[extname(file)]
   if(!file.startsWith(resolve(root)+sep)||!type)reject(404)
   let content=await readFile(file)
   if(type==='text/html')content=content.toString().replace('<head>','<head><meta name="devshelf-service" content="1">')
   res.setHeader('Content-Type',type+'; charset=utf-8')
   res.end(content)
  }catch(e){
   const status=e.status|| (e.code==='ENOENT'?404:e instanceof SyntaxError?400:502)
   res.writeHead(status,{'Content-Type':'text/plain; charset=utf-8'})
   res.end(status===403?'Access denied. Check origin and GitHub App settings. 拒绝访问，请检查来源与 GitHub App 设置。':'Request failed. 请求失败。')
  }
 })
 return server
}
if(resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const port=Number(process.env.PORT||4180)
 service(process.env).listen(port,'127.0.0.1',()=>console.log('DevShelf · http://127.0.0.1:'+port))
}

