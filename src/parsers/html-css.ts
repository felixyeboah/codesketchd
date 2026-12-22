import {configureNesting, parser} from '@lezer/html'
import {parser as css} from '@lezer/css'
import {parser as javascript} from '@lezer/javascript'

type Attrs = {[name: string]: string}
const events = ('beforeunload copy cut dragstart dragover dragleave dragenter dragend drag paste focus blur change click load ' +
  'mousedown mouseenter mouseleave mouseup keydown keyup resize scroll unload').split(' ')

// The same nesting as the editor's HTML mode: CSS in <style>, JavaScript in <script>.
export default parser.configure({
  wrap: configureNesting([
    {tag: 'script', attrs: (a: Attrs) => !a.type || /^(?:text|application)\/(?:x-)?(?:java|ecma)script$|^module$|^$/i.test(a.type), parser: javascript},
    {tag: 'style', attrs: (a: Attrs) => (!a.lang || a.lang === 'css') && (!a.type || /^(text\/)?(x-)?(stylesheet|css)$/i.test(a.type)), parser: css},
  ], [
    {name: 'style', parser: css.configure({top: 'Styles'})},
    ...events.map(name => ({name: 'on' + name, parser: javascript})),
  ]),
})
