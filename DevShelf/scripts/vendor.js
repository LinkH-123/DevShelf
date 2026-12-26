import {readFileSync as read, writeFileSync as write, readdirSync} from 'node:fs'
import {htmlElementAttributes as attrs} from 'html-element-attributes'
const save=(f,s)=>write('dist/vendor/'+f,s)
const get=f=>read('node_modules/'+f,'utf8')
for(const [name,files] of Object.entries({
'editor.css':'lib/codemirror addon/fold/foldgutter addon/dialog/dialog addon/hint/show-hint theme/material-darker',
'editor.js':'lib/codemirror mode/xml/xml mode/javascript/javascript mode/css/css mode/htmlmixed/htmlmixed addon/edit/matchbrackets addon/edit/closebrackets addon/edit/closetag addon/fold/foldcode addon/fold/foldgutter addon/fold/brace-fold addon/fold/xml-fold addon/fold/comment-fold addon/dialog/dialog addon/search/searchcursor addon/search/search addon/hint/show-hint addon/hint/xml-hint addon/hint/javascript-hint addon/hint/html-hint addon/hint/css-hint addon/hint/anyword-hint addon/runmode/runmode'
})) save(name,files.split(' ').map(f=>get('codemirror/'+f+'.'+name.split('.')[1])).join('\n'))
save('tools.js',['lucide/dist/umd/lucide.min.js','acorn/dist/acorn.js','acorn-walk/dist/walk.js','jszip/dist/jszip.min.js','diff/dist/diff.min.js'].map(get).join('\n;\n')+'\nconst attributes = '+JSON.stringify(attrs)+';\n')
save('licenses.txt',Object.keys(JSON.parse(read('package.json')).devDependencies).map(p=>p+'\n'+get(p+'/'+readdirSync('node_modules/'+p).find(f=>/^licen[sc]e/i.test(f)))).join('\n\n'))
