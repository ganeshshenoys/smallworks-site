import {readFileSync as read, writeFileSync} from 'node:fs'
import {build} from 'esbuild'
import morph from './glass-morph.cjs'
const source = name => read(new URL(name, import.meta.url),'utf8')
const result = await build({
 plugins:[morph],
 stdin:{contents:source('story.js').replace('// MORPH_RENDERER',()=>source('morph.js')),resolveDir:import.meta.dirname},
 define:{CAST:JSON.stringify(JSON.parse(source('cast.json'))), SHAPES:JSON.stringify(['cloud','star'].map(id=>JSON.parse(source(id+'.json'))))},
 bundle:true,minify:true,write:false,target:'safari18'
})
writeFileSync(new URL('../../assets/bots.js',import.meta.url),'/*!'+source('OpenBotLicense.txt')+'*/\n'+result.outputFiles[0].text)
