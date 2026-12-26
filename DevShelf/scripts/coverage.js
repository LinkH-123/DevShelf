import {writeFileSync} from 'node:fs'
import {catalog} from './catalog.js'
const {docs,gallery,stages,terms,nav,shortcuts,attrsMap}=catalog()
const name=a=>Array.isArray(a.title)?a.title[0]:a.title
const lines=['# DevShelf coverage checklist','',
'Generated from the actual reference, gallery and roadmap records. A check means a working entry exists. It does not certify exhaustive coverage of the standard or individual editorial review.','',
'## Site sections','',...Object.entries(nav).map(([k,[,en,zh]])=>'- [x] '+en+' / '+zh+'  `#'+k+'`'),'',
'## Reference coverage','',
docs.length+' articles including '+docs.filter(a=>a.tag).length+' HTML element entries, '+Object.keys(attrsMap()).length+' indexed attribute names, '+docs.filter(a=>a.selector).length+' CSS comparison labs and '+docs.filter(a=>a.group[0]==='Practical examples').length+' interactive JavaScript projects.','']
for(const lang of ['html','css','js','git']){
 const records=docs.filter(a=>a.lang===lang)
 lines.push('### '+lang.toUpperCase()+' · '+records.length,'')
 for(const group of new Set(records.map(a=>a.group[0]))){
  const entries=records.filter(a=>a.group[0]===group)
  lines.push('- [x] **'+group+' / '+entries[0].group[1]+'** — '+entries.map(a=>'`'+name(a)+'`').join(', '))
 }
 lines.push('')
}
lines.push('## Components and templates','',...gallery.map(a=>'- [x] '+a.title.join(' / ')+'  `#'+a.path+'`'),'',
'## Roadmap','',...stages.map((s,i)=>'- [x] '+(i+1)+'. '+s.title.join(' / ')+' — '+s.ids.length+' links and a project challenge'),'',
'## Other tools','',
'- [x] Inspector with element tree, live declaration switches, box model and computed styles',
'- [x] Color conversions, three harmonies, saved palettes and contrast calculations',
'- [x] Local font specimens with adjustable typography',
'- [x] Eight searchable printable cheat sheets',
'- [x] '+terms.length+' bilingual dictionary records with examples',
'- [x] '+shortcuts.length+' Windows and macOS shortcut drills',
'- [x] Sandbox, multi-file drafts, text file editing, autosave, console, split view and device presets',
'- [x] GitHub App server with local sign-in and commit fixtures',
'','## Remaining limits and verification','',
'- [ ] Complete an editorial review of every translation, individual element default, browser-specific attribute, parameter and code token. Many compact entries share group notes or rule-based explanations. Raw browser errors, editor prompts and sample interfaces may still be in English.',
'- [ ] Test live GitHub App consent, repository creation, restricted branch behavior and recovery with a configured personal account. No credentials are bundled. GitHub sync runs on the Node service, not in static hosting.',
'- [ ] Expand the compact single-page templates into multi-page examples if needed. Variations share structure with different styling. Login and commerce examples use only local demo state.',
'- [ ] Test physical devices and assistive technologies. Only representative desktop and emulated mobile paths have been checked.',
'- [ ] Preview deliberately restricts external resources, media, nested frames and persistent storage. Supply your own media and test real network activity in an exported project. The sandbox cannot guarantee interruption of every possible blocking program.',
'- [ ] Large repositories, binary editing and full browser bundling are outside this version. See README for supported sizes and file types.','')
writeFileSync('COVERAGE.md',lines.join('\n'))

