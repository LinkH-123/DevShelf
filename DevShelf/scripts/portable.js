import {readFileSync as read,writeFileSync as write} from 'node:fs'
const asset=(path,mime)=>'data:'+mime+';base64,'+read('dist/'+path).toString('base64')
let html=read('dist/index.html','utf8')
html=html.replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,f)=>'<style>\n'+read('dist/'+f,'utf8')+'\n</style>')
html=html.replace(/assets\/(?:mark|layers)\.svg/g,f=>asset(f,'image/svg+xml'))
html=html.replace(/<script defer src="([^"]+)"><\/script>/g,(_,f)=>{
 const text=read('dist/'+f,'utf8').replaceAll('assets/mark.svg',asset('assets/mark.svg','image/svg+xml'))
 return '<script defer src="data:text/javascript;charset=utf-8;base64,'+Buffer.from(text).toString('base64')+'"></script>'
})
html=html.replace('</body>','<template id="licenses">'+read('dist/vendor/licenses.txt','utf8').replaceAll('&','&amp;').replaceAll('<','&lt;')+'</template></body>')
write(process.argv[2]||'DevShelf.html',html)

