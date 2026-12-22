import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {createServer} from 'vite'

// Render the real lesson tree without opening a listening port or executing
// any program. Browser checks cover interaction, playback and editor state.
globalThis.matchMedia=()=>({matches:true})
const vite=await createServer({server:{middlewareMode:true,hmr:false,watch:null},appType:'custom',optimizeDeps:{noDiscovery:true}})
try{
  const {default:Study}=await vite.ssrLoadModule('/src/Study.tsx')
  const {Course,useCourse}=await vite.ssrLoadModule('/src/progress.tsx')
  const {languages}=await vite.ssrLoadModule('/src/languages.ts')
  await vite.ssrLoadModule('/src/depth/catalog.ts')
  const {loadParser}=await vite.ssrLoadModule('/src/parserLoader.ts')
  await Promise.all(Object.keys(languages).map(loadParser))
  function LessonPage({language,lesson}){
    return createElement(Course.Provider,{value:useCourse(language)},
      createElement(Study,{lesson,playground:false}))
  }
  for(const [language,{lessons,chapterOrder,chapters}] of Object.entries(languages)){
    assert.deepEqual([...new Set(lessons.map(l=>l.chapter))],chapterOrder)
    assert.equal(chapterOrder.length,chapters.length)
    if(language==='go' || language==='rust')assert.match(chapters[chapterOrder.at(-1)].title,/projects/i)
    for(const lesson of lessons){
      const html=renderToStaticMarkup(createElement(LessonPage,{language,lesson}))
      const key=language+' '+lesson.id
      for(const part of ['anatomy','sketch','chapter-example','vocabulary','guess-options']){
        assert(html.includes('class="'+part+'"'),key+' lacks '+part)
      }
      assert.equal(html.match(/class="quiz"/g)?.length,3,key)
      assert.equal(html.match(/class="letter"/g)?.length,9,key)
      assert.equal(html.match(/data-note="/g)?.length,lesson.code.split('\n').filter(s=>s.trim()).length,key)
      assert.equal(html.includes('class="variable-lab"'),lesson.id==='2.1',key)
      assert.equal(html.includes('class="case-options"'),lesson.index===chapters[lesson.chapter].lessons.length-1,key)
      assert(!html.includes('description? undefined'),key)
    }
    console.log('Rendered',lessons.length,language,'lessons')
  }
}finally{
  await vite.close()
}
