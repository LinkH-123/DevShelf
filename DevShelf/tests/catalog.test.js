import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import vm from 'node:vm'
import {parse} from 'acorn'
import {catalog} from '../scripts/catalog.js'
const c=catalog()
test('Classic scripts compile together in index order',()=>{
 const scripts=Array.from(readFileSync('dist/index.html','utf8').matchAll(/<script defer src="([^"]+)"/g),m=>readFileSync('dist/'+m[1],'utf8'))
 new vm.Script(scripts.join('\n;\n'))
})
test('Unique reference routes, bilingual fields and live exercise data',()=>{
 const all=[...c.docs,...c.gallery,...c.terms]
 assert.equal(new Set(all.map(a=>a.path)).size,all.length)
 for(const a of all){
  for(const field of ['title','desc','detail','tip','group','example'])if(a[field]&&Array.isArray(a[field])){
    assert(a[field][0]&&a[field][1],a.path+' '+field)
  }
  if(a.lang)assert(a[a.lang],a.path)
  if(a.tag)assert(a.params.includes('id')&&a.params.includes('class'),a.tag)
  if(a.selector)assert(a.css.includes(a.id+': '+a.params[0]),a.path)
 }
 assert.equal(c.stages.length,13)
 for(const s of c.stages)for(const id of s.ids)assert(c.docs.some(a=>a.path===id),id)
})
test('All example JavaScript parses, including gallery and module imports',()=>{
 for(const a of [...c.gallery,...c.docs]){
  for(const [name,text] of Object.entries(c.sourceFiles(a)))if(name.endsWith('.js'))parse(text,{ecmaVersion:'latest',sourceType:'module'})
 }
})
test('Bilingual intent search, fuzzy names and HTML attributes',()=>{
 for(const s of ['How to center a div','如何居中'])assert.equal(c.findMatches(s)[0].id,'justify-content')
 assert(c.findMatches('justfy-content').some(a=>a.id==='justify-content'))
 assert(c.findMatches('getElementById()').some(a=>a.id==='getelementbyid'))
 assert(c.attrsMap().href.some(a=>a.tag==='a'))
})
test('Contrast, paths, loop instrumentation and change lists',()=>{
 assert.equal(c.contrast('#000000','#ffffff'),21)
 assert(!c.cleanPath('../bad.js'));assert(c.cleanPath('js/sample.js'))
 assert(c.guarded('while(true) {}','file.js').includes('__loopCheck'))
 assert.equal(c.changes({files:{a:'new',b:'same'},base:{b:'same',c:'gone'}}).length,2)
})

