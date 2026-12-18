import {CheckCircle2, AlertTriangle} from 'lucide-react'
import {RichText} from './RichText'

type Option = {option: string, bestFor: string, watchOut: string}

export function Tradeoffs({options, title = 'Which approach fits?'}: {options: Option[], title?: string}) {
  return <section className="arch-section option-guide">
    <h2>{title}</h2>
    {options.map((item,i) => <article key={item.option}>
      <h3><span aria-hidden="true">{String.fromCharCode(65+i)}</span><RichText text={item.option}/></h3>
      <dl>
        <div>
          <dt><CheckCircle2 size={17}/>Best for</dt>
          <dd><RichText text={item.bestFor}/></dd>
        </div>
        <div>
          <dt><AlertTriangle size={17}/>Watch out for</dt>
          <dd><RichText text={item.watchOut}/></dd>
        </div>
      </dl>
    </article>)}
  </section>
}
