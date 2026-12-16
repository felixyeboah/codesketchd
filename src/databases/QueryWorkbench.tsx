import {useEffect, useState} from 'react'
import {Bug, CheckCircle2, Eye, Lightbulb, Play, RotateCcw, Sparkles, Terminal} from 'lucide-react'
import type {DbBugHunt, DbCaseStudy, DbPractice, DbWorkedExample, TablePreview} from './types'
import {Sparks, celebrate} from '../Sparks'
import {RichText} from '../architecture/RichText'

function MiniTable({table}: {table: TablePreview}) {
  return <div className="study-table-box">
    <div className="study-table-label">{table.title}</div>
    <div className="arch-table-wrap">
      <table className="arch-table">
        <thead>
          <tr>{table.columns.map(c => <th key={c}><code>{c}</code></th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map((row, ri) => (
            <tr key={ri}>{row.map((cell, ci) => <td key={ci}><code>{cell}</code></td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
}

export function WorkedExamples({examples}: {examples: DbWorkedExample[]}) {
  return <div className="study-examples-stack">
    {examples.map((ex, i) => (
      <article key={ex.title} className="study-example-card">
        <div className="study-ex-head">
          <span className="study-ex-num">Example {i + 1}</span>
          <h3>{ex.title}</h3>
        </div>
        <p className="study-ex-goal"><RichText text={ex.goal}/></p>
        <pre className="study-code"><code>{ex.code}</code></pre>
        {(ex.inputTable || ex.outputTable || ex.outputJson) && (
          <div className={`study-io-grid ${ex.inputTable && (ex.outputTable || ex.outputJson) ? 'two-col' : ''}`}>
            {ex.inputTable && <MiniTable table={ex.inputTable}/>}
            {ex.outputTable && <MiniTable table={ex.outputTable}/>}
            {ex.outputJson && (
              <div className="study-table-box">
                <div className="study-table-label">Result output</div>
                <pre className="study-code study-json"><code>{ex.outputJson}</code></pre>
              </div>
            )}
          </div>
        )}
        <div className="study-walkthrough">
          <strong>Step-by-step breakdown</strong>
          <ol>
            {ex.walkthrough.map((step, si) => <li key={si}><RichText text={step}/></li>)}
          </ol>
        </div>
      </article>
    ))}
  </div>
}

export function CaseStudyCard({study}: {study: DbCaseStudy}) {
  return <article className="study-case-card">
    <div className="study-case-kicker"><Sparkles size={16}/>Real-World Case Study</div>
    <h3>{study.title}</h3>
    <p className="study-case-scenario"><RichText text={study.scenario}/></p>
    <div className="study-metrics-compare">
      <div className="study-metric bad"><span>Before</span><strong>{study.metricsBefore}</strong></div>
      <div className="study-metric good"><span>After</span><strong>{study.metricsAfter}</strong></div>
    </div>
    <p className="study-root-cause"><strong>Root cause:</strong> <RichText text={study.rootCause}/></p>
    <ol className="study-fix-steps">
      {study.solutionSteps.map((s, i) => <li key={i}><RichText text={s}/></li>)}
    </ol>
    <pre className="study-code"><code>{study.solutionCode}</code></pre>
  </article>
}

export function BugHuntCard({bug}: {bug: DbBugHunt}) {
  const [showHint, setShowHint] = useState(false)
  const [revealed, setRevealed] = useState(false)
  useEffect(() => { setShowHint(false); setRevealed(false) }, [bug.title])

  return <article className="study-bug-card">
    <div className="study-bug-head">
      <Bug size={20}/>
      <div>
        <span className="study-bug-kicker">Spot the Bug</span>
        <h3>{bug.title}</h3>
      </div>
    </div>
    <p><RichText text={bug.prompt}/></p>
    <pre className="study-code study-broken"><code>{bug.brokenCode}</code></pre>
    <div className="study-bug-actions">
      <button className="study-btn" onClick={() => setShowHint(h => !h)}><Lightbulb size={15}/>{showHint ? 'Hide hint' : 'Need a hint?'}</button>
      <button className="study-btn primary" onClick={() => setRevealed(r => !r)}><Eye size={15}/>{revealed ? 'Hide production fix' : 'Reveal diagnosis & fix'}</button>
    </div>
    {showHint && <div className="study-hint-box"><strong>Hint:</strong> <RichText text={bug.hint}/></div>}
    {revealed && (
      <div className="study-fix-reveal">
        <p><strong>Why it breaks:</strong> <RichText text={bug.whyBroken}/></p>
        <pre className="study-code study-fixed"><code>{bug.fixedCode}</code></pre>
        <p className="study-takeaway"><strong>Takeaway:</strong> <RichText text={bug.takeaway}/></p>
      </div>
    )}
  </article>
}

export function QueryWorkbench({practice, langLabel}: {practice: DbPractice, langLabel: string}) {
  const [code, setCode] = useState(practice.starterCode)
  const [checked, setChecked] = useState<{ok: boolean, missing: string[]} | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [showSolution, setShowSolution] = useState(false)

  useEffect(() => {
    setCode(practice.starterCode)
    setChecked(null)
    setShowHint(false)
    setShowSolution(false)
  }, [practice.prompt, practice.starterCode])

  function checkQuery(e: React.MouseEvent<HTMLButtonElement>) {
    const normalized = code.toLowerCase().replace(/\s+/g, ' ')
    const missing = practice.expectedKeywords.filter(k => !normalized.includes(k.toLowerCase()))
    const ok = missing.length === 0
    if (ok) celebrate(e)
    setChecked({ok, missing})
  }

  return <article className="study-practice-card dotted">
    <div className="study-practice-head">
      <Terminal size={20}/>
      <div>
        <span className="study-bug-kicker">Hands-on {langLabel} Practice</span>
        <h3>Try writing it yourself</h3>
      </div>
    </div>
    <p><RichText text={practice.prompt}/></p>
    <textarea
      className="study-editor"
      aria-label={`Write your ${langLabel} query`}
      rows={7}
      spellCheck={false}
      value={code}
      onChange={e => { setCode(e.target.value); setChecked(null) }}
    />
    <div className="study-bug-actions">
      <button className="study-btn primary" onClick={checkQuery}><Sparks><Play size={15}/></Sparks>Check my query</button>
      <button className="study-btn" onClick={() => setShowHint(h => !h)}><Lightbulb size={15}/>{showHint ? 'Hide hint' : 'Hint'}</button>
      <button className="study-btn" onClick={() => { setShowSolution(s => !s) }}><Eye size={15}/>{showSolution ? 'Hide solution' : 'Show solution'}</button>
      <button className="study-btn" onClick={() => { setCode(practice.starterCode); setChecked(null) }}><RotateCcw size={15}/>Reset</button>
    </div>
    {showHint && <div className="study-hint-box"><strong>Hint:</strong> <RichText text={practice.hint}/></div>}
    {checked && (
      <div className={`study-check-result ${checked.ok ? 'ok' : 'retry'}`} role="status">
        {checked.ok ? (
          <>
            <div className="study-check-title"><CheckCircle2 size={18}/><strong>Great query! All key clauses are in place.</strong></div>
            <p><RichText text={practice.explanation}/></p>
            <div className="study-table-label">Expected output</div>
            <pre className="study-code"><code>{practice.sampleOutput}</code></pre>
          </>
        ) : (
          <p>
            <strong>Almost there!</strong> Your query is still missing: {checked.missing.map((m, i) => <span key={m}>{i > 0 ? ', ' : ''}<code>{m}</code></span>)}.
          </p>
        )}
      </div>
    )}
    {showSolution && (
      <div className="study-fix-reveal">
        <div className="study-table-label">Reference solution</div>
        <pre className="study-code study-fixed"><code>{practice.solutionCode}</code></pre>
        <p><RichText text={practice.explanation}/></p>
        <div className="study-table-label">Expected output</div>
        <pre className="study-code"><code>{practice.sampleOutput}</code></pre>
      </div>
    )}
  </article>
}
