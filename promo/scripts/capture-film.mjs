import {chromium} from 'playwright-core'
import {mkdirSync} from 'node:fs'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined})
const page=await browser.newPage({viewport:{width:1440,height:950},deviceScaleFactor:2,reducedMotion:'reduce'})
await page.addInitScript(()=>localStorage.setItem('gosketch-analytics','no'))
const dir='public/film'
mkdirSync(dir,{recursive:true})
const open=async route=>{
  await page.goto((process.env.BASE||'http://127.0.0.1:5191')+route,{waitUntil:'networkidle'})
  await page.reload({waitUntil:'networkidle'})
  await page.evaluate(()=>document.fonts.ready)
}
async function snap(el,name){
  await el.evaluate(x=>x.scrollIntoView({block:'center',behavior:'instant'}))
  await page.waitForTimeout(300)
  const box=await el.boundingBox()
  console.log(name,box)
  await el.screenshot({path:dir+'/'+name+'.png'})
}
await open('/')
await snap(page.locator('.choice.javascript').locator('..'),'picker')
await open('/javascript/lesson/1.2')
const sketch=page.locator('.sketch').first()
const editor=page.locator('.editor-area').first()
for(const n of [1,2,3]){
  await sketch.locator('button[aria-label^="Step '+n+'"]').click()
  await snap(sketch,'draw'+n)
}
const run = editor.locator('button.run')
async function execute(name){
  await run.click()
  await editor.locator('.output').getByText(/Ran successfully/).waitFor({timeout:7000})
  await snap(editor,name)
}
await snap(editor,'code')
await execute('seven')
const line=editor.locator('.cm-content:visible').first()
await line.click()
await page.keyboard.press('Home')
const pos=(await line.innerText()).indexOf('3')
for(let i=0;i<pos;i++)await page.keyboard.press('ArrowRight')
await page.keyboard.press('Shift+ArrowRight')
await snap(editor,'selected')
await page.keyboard.type('5')
await snap(editor,'changed')
await execute('eleven')
console.log(await editor.innerText())
await open('/')
for(const name of ['go','rust']){
  await snap(page.locator('.choice.'+name).locator('..'),name)
}
await browser.close()
