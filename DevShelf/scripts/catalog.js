import * as acorn from 'acorn'
import * as walk from 'acorn-walk'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
import {htmlElementAttributes as attributes} from 'html-element-attributes'
export function catalog(){
 
 const ctx=vm.createContext({acorn:{...acorn,walk},attributes,window:{addEventListener(){}},document:{querySelector:()=>null}})
 for(const file of ['js/core','content/html','content/css','content/javascript','content/resources','content/gallery','content/notes','js/learn','js/tools','js/projects','js/sandbox']){
  vm.runInContext(readFileSync('dist/'+file+'.js','utf8'),ctx,{filename:file+'.js'})
 }
 return vm.runInContext('({nav,docs,gallery,terms,stages,shortcuts,attrsMap,findMatches,contrast,guarded,cleanPath,sourceFiles,prefs,changes})',ctx)
}



