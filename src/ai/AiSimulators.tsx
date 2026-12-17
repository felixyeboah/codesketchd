import {useState} from 'react'
import {ArrowRight, Brain, CheckCircle2, Layers, Lock, Play, Search, ShieldAlert, ShieldCheck, Zap} from 'lucide-react'

function KvCacheSim() {
  const [prefixStable, setPrefixStable] = useState(true)
  const [prefixTok, setPrefixTok] = useState(12000)
  const ttftMs = prefixStable ? Math.round(180 + prefixTok * 0.008) : Math.round(320 + prefixTok * 0.14)
  const costPer1k = prefixStable ? (prefixTok * 0.0003 + 600 * 0.003).toFixed(2) : ((prefixTok + 600) * 0.003).toFixed(2)

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>KV Prompt Cache &amp; TTFT Latency Lab</strong>
      <span>Compare placing a dynamic timestamp at line 1 vs. keeping the system prefix byte-identical</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={prefixStable} onClick={() => setPrefixStable(true)}>Stable Prefix (KV Cache HIT)</button>
      <button aria-pressed={!prefixStable} onClick={() => setPrefixStable(false)}>Timestamp on Line 1 (Cache MISS)</button>
      <button onClick={() => setPrefixTok(t => t >= 36000 ? 6000 : t + 6000)}>Prefix size: {(prefixTok / 1000).toFixed(0)}K tokens</button>
    </div>
    <div className="arch-server-grid">
      <div className={`arch-server-box ${prefixStable ? 'ok' : 'down'}`}><strong>Time to First Token</strong><span>{ttftMs} ms</span></div>
      <div className={`arch-server-box ${prefixStable ? 'ok' : 'hot'}`}><strong>Input Cost / 1K reqs</strong><span>${costPer1k}</span></div>
      <div className="arch-server-box ok"><strong>Prefix Reused</strong><span>{prefixStable ? '95% cached' : '0% (re-prefilled)'}</span></div>
    </div>
    <output className="arch-sim-out">
      {prefixStable
        ? `KV Cache HIT! Because system rules, tool schemas, and docs stay byte-identical at the start of every request, the model skips re-computing ${(prefixTok / 1000).toFixed(0)}K prefill tokens—slashing TTFT and input cost by up to 90%.`
        : `Cache MISS on every request! Putting \`Current time: 2026-12-17 00:45:12\` on line 1 invalidates the entire ${(prefixTok / 1000).toFixed(0)}K-token KV prefix, forcing full GPU prefill every turn.`}
    </output>
  </div>
}

function ContextBudgetSim() {
  const [strategy, setStrategy] = useState<'dump' | 'budget'>('budget')
  const [turns, setTurns] = useState(14)
  const used = strategy === 'dump' ? Math.min(128, 12 + turns * 7) : Math.min(32, 10 + Math.min(turns, 6) * 2)
  const recall = strategy === 'dump' ? Math.max(46, 94 - turns * 3) : 95

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Context Budget &amp; Rot Lab</strong>
      <span>Compare dumping full raw history vs. bounded context slots with rolling compaction</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={strategy === 'budget'} onClick={() => setStrategy('budget')}>Bounded Budget + Compaction</button>
      <button aria-pressed={strategy === 'dump'} onClick={() => setStrategy('dump')}>Dump Full Unbounded History</button>
      <button onClick={() => setTurns(t => t >= 20 ? 4 : t + 4)}>Conversation turn: #{turns}</button>
    </div>
    <div className="arch-server-grid">
      <div className={`arch-server-box ${used > 60 ? 'hot' : 'ok'}`}><strong>Context Window Used</strong><span>{used}K tokens</span></div>
      <div className={`arch-server-box ${recall < 75 ? 'down' : 'ok'}`}><strong>Instruction Recall</strong><span>{recall}%</span></div>
      <div className="arch-server-box ok"><strong>Signal-to-Noise</strong><span>{strategy === 'budget' ? 'High (compacted)' : 'Low (stale tool logs)'}</span></div>
    </div>
    <output className="arch-sim-out">
      {strategy === 'budget'
        ? `At turn #${turns}, old tool outputs are compacted into a crisp summary while pinned system rules stay sharp—keeping context under ${used}K tokens and instruction recall at ${recall}%.`
        : `At turn #${turns}, raw JSON dumps ballooned context to ${used}K tokens—causing "context rot" where the model forgets constraints buried in the middle (${recall}% recall).`}
    </output>
  </div>
}

function StructuredOutputSim() {
  const [mode, setMode] = useState<'prose' | 'schema'>('schema')
  const [edgeCase, setEdgeCase] = useState(true)
  const crashed = mode === 'prose' && edgeCase

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Free-Text JSON vs. Constrained Decoding Lab</strong>
      <span>Compare asking "please reply in JSON" against grammar-constrained JSON Schema output</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={mode === 'schema'} onClick={() => setMode('schema')}>Constrained JSON Schema</button>
      <button aria-pressed={mode === 'prose'} onClick={() => setMode('prose')}>Prompt-Only ("Return JSON")</button>
      <button aria-pressed={edgeCase} onClick={() => setEdgeCase(v => !v)}>Input: {edgeCase ? 'Tricky quote + apology' : 'Simple query'}</button>
    </div>
    <pre className="db-code-mini">{crashed
      ? 'Sure! Here is the JSON you requested:\n```json\n{ "intent": "refund", "reason": "Customer said "broken"", }\n```'
      : '{\n  "reasoning": "Customer reports damaged package within 14-day window.",\n  "intent": "refund",\n  "confidence": 0.96\n}'}</pre>
    <div className="arch-breaker-bar">
      <span className={`arch-pill ${crashed ? 'bad' : 'ok'}`}>
        {crashed ? <ShieldAlert size={16}/> : <ShieldCheck size={16}/>}
        {crashed ? 'JSON.parse() CRASHED (trailing comma + prose)' : 'Zod Schema Validation: 100% PASS'}
      </span>
    </div>
  </div>
}

function ChunkingSim() {
  const [chunker, setChunker] = useState<'fixed' | 'contextual'>('contextual')
  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Naive Fixed Chunking vs. Contextual Heading Chunking</strong>
      <span>See what a retrieval chunk actually looks like when indexed into pgvector</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={chunker === 'fixed'} onClick={() => setChunker('fixed')}>Fixed 500-char slice</button>
      <button aria-pressed={chunker === 'contextual'} onClick={() => setChunker('contextual')}>Heading + Contextual Prefix</button>
    </div>
    <pre className="db-code-mini">{chunker === 'fixed'
      ? '...it increases to 25% after 30 days. Customers on the\nEnterprise tier receive an automatic extension if they...'
      : '[Doc: Billing Policy v4 | Section: Late Fees & Grace Periods | Tenant: acme]\nStandard invoices incur a 5% fee after 14 days and 25% after 30 days.\nEnterprise accounts receive an automatic 15-day grace extension upon request.'}</pre>
    <output className="arch-sim-out">
      {chunker === 'contextual'
        ? 'The chunk carries its document title, section heading, and tenant metadata—so embeddings match "Enterprise late fee grace period" cleanly and never leak across tenants.'
        : 'The fixed slice cut off what "it" refers to and stripped the document heading—causing the vector search to miss the query or hallucinate the policy name!'}
    </output>
  </div>
}

function HybridRagSim() {
  const [searchMode, setSearchMode] = useState<'vector' | 'bm25' | 'hybrid'>('hybrid')
  const [query, setQuery] = useState<'code' | 'concept'>('code')
  const topHit = query === 'code'
    ? searchMode === 'vector'
      ? {rank: '#11 (Missed top-5!)', doc: 'General network troubleshooting guide', score: '0.61'}
      : searchMode === 'bm25'
      ? {rank: '#1 Exact Match', doc: 'Runbook: Fixing ERR_PG_40901 Deadlock', score: '14.8 BM25'}
      : {rank: '#1 (RRF + Reranked)', doc: 'Runbook: Fixing ERR_PG_40901 Deadlock', score: '0.97 rerank'}
    : searchMode === 'bm25'
      ? {rank: '#9 (No exact words!)', doc: 'Unrelated billing FAQ', score: '1.2 BM25'}
      : searchMode === 'vector'
      ? {rank: '#2 Semantic Match', doc: 'Handling duplicate charge retries safely', score: '0.86 cosine'}
      : {rank: '#1 (RRF + Reranked)', doc: 'Handling duplicate charge retries safely', score: '0.96 rerank'}

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Hybrid Search (BM25 + Vector + Rerank) Lab</strong>
      <span>Test an exact error code vs. a conceptual question across retrieval engines</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={query === 'code'} onClick={() => setQuery('code')}><Search size={14}/>Query: "ERR_PG_40901"</button>
      <button aria-pressed={query === 'concept'} onClick={() => setQuery('concept')}><Search size={14}/>Query: "prevent double billing"</button>
      <span className="arch-divider">|</span>
      <button aria-pressed={searchMode === 'vector'} onClick={() => setSearchMode('vector')}>Vector Only</button>
      <button aria-pressed={searchMode === 'bm25'} onClick={() => setSearchMode('bm25')}>BM25 Only</button>
      <button aria-pressed={searchMode === 'hybrid'} onClick={() => setSearchMode('hybrid')}>Hybrid RRF + Rerank</button>
    </div>
    <div className="arch-server-grid">
      <div className={`arch-server-box ${topHit.rank.startsWith('#1') || topHit.rank.startsWith('#2') ? 'ok' : 'down'}`}><strong>Target Doc Rank</strong><span>{topHit.rank}</span></div>
      <div className="arch-server-box ok"><strong>Top Retrieved Doc</strong><span>{topHit.doc}</span></div>
      <div className="arch-server-box ok"><strong>Relevance Signal</strong><span>{topHit.score}</span></div>
    </div>
    <output className="arch-sim-out">
      {searchMode === 'hybrid'
        ? 'Hybrid RRF fuses BM25 exact keyword matches with dense semantic vectors, then a cross-encoder reranks the top 50 candidates down to the best 5—winning on BOTH error codes and plain-English concepts!'
        : searchMode === 'vector'
        ? 'Pure vector embeddings smooth out exact identifiers like ERR_PG_40901 or SKU-9914—combine with BM25 lexical search.'
        : 'Pure BM25 nails exact error codes but misses conceptual paraphrases like "prevent double billing" when the doc says "idempotency keys".'}
    </output>
  </div>
}

function ToolCallingSim() {
  const [step, setStep] = useState(0)
  const [confirmGate, setConfirmGate] = useState(true)
  const steps = [
    {label: '1. User Ask', note: '"Refund order #402 ($12)"'},
    {label: '2. LLM Tool Call', note: 'get_order({ id: "402" })'},
    {label: '3. MCP Result', note: '{ status: "paid", cents: 1200 }'},
    {label: '4. Write Gate', note: confirmGate ? 'Human clicks Approve Refund' : 'Unchecked immediate write!'},
    {label: '5. Final Reply', note: 'Refunded $12 with receipt #R-88'},
  ]
  const active = Math.min(step, steps.length - 1)

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>MCP Tool-Calling &amp; Write-Confirmation Lab</strong>
      <span>Step through the host-mediated tool loop between the LLM and an MCP server</span>
    </div>
    <div className="arch-sim-controls">
      <button className="arch-sim-action" onClick={() => setStep(s => (s + 1) % steps.length)}><Play size={14}/>Next turn ({active + 1}/5)</button>
      <button aria-pressed={confirmGate} onClick={() => setConfirmGate(v => !v)}>
        Write Confirmation Gate: {confirmGate ? 'ON (Safe)' : 'OFF (Auto-Refund)'}
      </button>
    </div>
    <div className="arch-flow-track">
      {steps.map((s, i) => (
        <div key={s.label} className="arch-flow-item">
          <div className={`arch-node ${i <= active ? 'lit' : ''} ${i === active ? 'current' : ''}`}>
            <strong>{s.label}</strong>
            <small>{s.note}</small>
          </div>
          {i < steps.length - 1 && <ArrowRight className={`arch-arrow ${i < active ? 'lit' : ''}`} size={15}/>}
        </div>
      ))}
    </div>
    <output className="arch-sim-out">
      {confirmGate
        ? 'Read tools (get_order) run automatically, while irreversible money-moving writes (refund_order) pause for explicit confirmation plus an idempotency key.'
        : 'Warning: letting a model fire irreversible write tools with zero confirmation allows hallucinated parameters or prompt injections to issue unauthorized refunds!'}
    </output>
  </div>
}

function AgentLoopSim() {
  const [pattern, setPattern] = useState<'workflow' | 'bounded' | 'unbounded'>('bounded')
  const stats = {
    workflow: {steps: '3 fixed', latency: '1.8 sec', cost: '$0.004', risk: '0% infinite loop', note: 'Deterministic workflow (Classify → Retrieve → Format). Always start here when the steps are known ahead of time!'},
    bounded: {steps: 'Max 6 (cap)', latency: '4.2 sec', cost: '$0.028', risk: 'Capped + fallback', note: 'Bounded ReAct loop handles open-ended research tasks while hard step caps, loop detection, and dollar budgets prevent runaway bills.'},
    unbounded: {steps: '37 (stuck!)', latency: '94 sec', cost: '$1.85 / run', risk: 'HIGH thrash risk', note: 'Without a step cap or duplicate-tool detector, a failing API causes the agent to retry the exact same broken call until the context overflows.'},
  }[pattern]

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Workflow vs. Bounded Agent Loop Lab</strong>
      <span>Compare predictable workflows against bounded and unbounded ReAct loops</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={pattern === 'workflow'} onClick={() => setPattern('workflow')}>Deterministic Workflow</button>
      <button aria-pressed={pattern === 'bounded'} onClick={() => setPattern('bounded')}>Bounded ReAct Agent</button>
      <button aria-pressed={pattern === 'unbounded'} onClick={() => setPattern('unbounded')}>Unbounded while(true) Loop</button>
    </div>
    <div className="arch-server-grid">
      <div className={`arch-server-box ${pattern === 'unbounded' ? 'down' : 'ok'}`}><strong>LLM Steps</strong><span>{stats.steps}</span></div>
      <div className={`arch-server-box ${pattern === 'unbounded' ? 'down' : 'ok'}`}><strong>Latency</strong><span>{stats.latency}</span></div>
      <div className={`arch-server-box ${pattern === 'unbounded' ? 'hot' : 'ok'}`}><strong>Cost / Task</strong><span>{stats.cost}</span></div>
      <div className={`arch-server-box ${pattern === 'unbounded' ? 'down' : 'ok'}`}><strong>Loop Risk</strong><span>{stats.risk}</span></div>
    </div>
    <output className="arch-sim-out"><Brain size={16}/> <strong>Rule of thumb:</strong> {stats.note}</output>
  </div>
}

function EvalPyramidSim() {
  const [gate, setGate] = useState<'vibes' | 'ci-evals'>('ci-evals')
  const [upgrade, setUpgrade] = useState(true)
  const regressionCaught = gate === 'ci-evals' && upgrade

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>CI Eval Regression Gate Lab (200 Golden Cases)</strong>
      <span>Test a prompt tweak before shipping with "looks good to me" vs. automated evals</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={gate === 'ci-evals'} onClick={() => setGate('ci-evals')}>Automated Eval Suite (Code + Judge)</button>
      <button aria-pressed={gate === 'vibes'} onClick={() => setGate('vibes')}>Manual 3-Prompt Spot Check</button>
      <button aria-pressed={upgrade} onClick={() => setUpgrade(v => !v)}>Change: {upgrade ? 'Shorten system prompt' : 'Baseline prompt'}</button>
    </div>
    <div className="arch-breaker-bar">
      <span className={`arch-pill ${regressionCaught ? 'warn' : upgrade ? 'bad' : 'ok'}`}>
        {regressionCaught ? <ShieldCheck size={16}/> : upgrade ? <ShieldAlert size={16}/> : <ShieldCheck size={16}/>}
        {regressionCaught ? 'REGRESSION CAUGHT IN CI (Citation recall dropped 94% → 71%)' : upgrade ? 'SHIPPED SILENT REGRESSION (3 spot checks looked fine!)' : 'ALL GATES GREEN (94% grounded · 100% JSON valid)'}
      </span>
    </div>
    <output className="arch-sim-out">
      {regressionCaught
        ? 'The shortened prompt looked cleaner on 3 manual queries, but the 200-case golden eval suite revealed a 23-point drop in abstention accuracy on out-of-scope billing questions!'
        : upgrade
        ? 'Manual spot checks only test the happy path you remember—subtle regressions slip straight into production unnoticed.'
        : 'Deterministic JSON/citation checks plus a human-calibrated LLM rubric judge give you fast confidence on every prompt or model upgrade.'}
    </output>
  </div>
}

function ModelRouterSim() {
  const [routing, setRouting] = useState<'all-frontier' | 'tiered'>('tiered')
  const [guardrails, setGuardrails] = useState(true)
  const monthlyCost = routing === 'tiered' ? '$1,420 / mo' : '$6,850 / mo'
  const p50Latency = routing === 'tiered' ? '480 ms' : '1,950 ms'

  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Production AI Model Router &amp; Guardrail Lab (1M reqs/mo)</strong>
      <span>Compare sending 100% traffic to one frontier model vs. tiered routing + prompt cache</span>
    </div>
    <div className="arch-sim-controls">
      <button aria-pressed={routing === 'tiered'} onClick={() => setRouting('tiered')}>Tiered Router (75% Fast / 25% Frontier)</button>
      <button aria-pressed={routing === 'all-frontier'} onClick={() => setRouting('all-frontier')}>Single Frontier Model (100%)</button>
      <button aria-pressed={guardrails} onClick={() => setGuardrails(v => !v)}>
        <Lock size={14}/>Prompt Injection Guardrails: {guardrails ? 'ON' : 'OFF'}
      </button>
    </div>
    <div className="arch-server-grid">
      <div className={`arch-server-box ${routing === 'tiered' ? 'ok' : 'hot'}`}><strong>Monthly Inference Bill</strong><span>{monthlyCost}</span></div>
      <div className={`arch-server-box ${routing === 'tiered' ? 'ok' : 'hot'}`}><strong>Median Latency (p50)</strong><span>{p50Latency}</span></div>
      <div className={`arch-server-box ${guardrails ? 'ok' : 'down'}`}><strong>Injection Defense</strong><span>{guardrails ? 'Sandboxed + Scoped' : 'Vulnerable'}</span></div>
    </div>
    <output className="arch-sim-out">
      <CheckCircle2 size={16}/>{' '}
      {routing === 'tiered'
        ? 'Routing 75% of classification, extraction, and FAQ queries to a fast small model + KV cache cuts inference cost by 79% and drops median latency 4× while reserving frontier reasoning for complex escalations.'
        : 'Sending simple FAQ lookups and JSON extraction to your heaviest reasoning model wastes 4.8× budget and adds 1.5 seconds of unnecessary wait time.'}
    </output>
  </div>
}

export function AiSimulator({id}: {id: string}) {
  if (id === 'tokens-context-kv') return <KvCacheSim/>
  if (id === 'context-engineering') return <ContextBudgetSim/>
  if (id === 'structured-outputs') return <StructuredOutputSim/>
  if (id === 'embeddings-chunking') return <ChunkingSim/>
  if (id === 'hybrid-rag-reranking') return <HybridRagSim/>
  if (id === 'tool-calling-mcp') return <ToolCallingSim/>
  if (id === 'agent-loops-memory') return <AgentLoopSim/>
  if (id === 'llm-evals-observability') return <EvalPyramidSim/>
  return <ModelRouterSim/>
}

export function AiSummaryBanner() {
  return <div className="arch-sim dotted">
    <div className="arch-sim-head">
      <strong>Demo Prompt vs. Production AI System</strong>
      <span>Getting a cool prototype takes 10 minutes; making it reliable, fast, and cheap takes real systems engineering</span>
    </div>
    <div className="arch-compare-cards">
      <div className="arch-mini-card">
        <strong><Zap size={15}/> Weekend AI Demo</strong>
        <ul>
          <li><strong>Context:</strong> Raw string concatenation, no token budget, uncached prefix.</li>
          <li><strong>Retrieval:</strong> Naive 500-char vector chunks with no tenant filter or reranker.</li>
          <li><strong>Quality:</strong> Tested on 3 happy-path prompts; silent regressions on model updates.</li>
        </ul>
      </div>
      <div className="arch-mini-card">
        <strong><Layers size={15}/> Production AI Engineering</strong>
        <ul>
          <li><strong>Context:</strong> Byte-stable KV prefix, structured JSON schemas, bounded compaction.</li>
          <li><strong>Retrieval &amp; Tools:</strong> Hybrid BM25 + vector RRF, cross-encoder rerank, scoped MCP tools.</li>
          <li><strong>Quality:</strong> Golden evals in CI, OpenTelemetry traces, tiered routing, and injection guardrails.</li>
        </ul>
      </div>
    </div>
  </div>
}
