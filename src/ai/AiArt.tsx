import type {AiTrackId} from './types'

const hand = 'var(--drawn)'

/** Hand-drawn sketchbook AI Engineering blueprint (680×440, matching ArchHeroArt/DbHeroArt/FactoryHeroArt). */
export function AiHeroArt({compact = false}: {compact?: boolean}) {
  return <svg
    className={compact ? 'arch-card-art' : 'arch-hero-art'}
    viewBox="0 0 680 440"
    fill="none"
    stroke="#17232c"
    strokeWidth="3.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="Hand-drawn AI Engineering pipeline showing Context and KV Cache, Hybrid RAG and MCP Tools, LLM Router, and Eval and Guardrail Gates"
  >
    <rect x="20" y="24" width="640" height="392" rx="24" fill="#fffef9"/>
    <g fill="#19253118" stroke="none">
      {Array.from({length: 19}, (_, xi) =>
        Array.from({length: 10}, (_, yi) => (
          <circle key={`${xi}-${yi}`} cx={46 + xi * 32} cy={88 + yi * 32} r="1.7"/>
        ))
      )}
    </g>
    <circle cx="52" cy="52" r="7" fill="#ff9f7f"/>
    <circle cx="76" cy="52" r="7" fill="#ffd966"/>
    <circle cx="100" cy="52" r="7" fill="#7ee3a8"/>
    <text x="122" y="59" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">ai-system.sketch</text>
    <rect x="492" y="38" width="142" height="28" rx="14" fill="#ece4ff" strokeWidth="2.2"/>
    <circle cx="510" cy="52" r="4.5" fill="#7c5cff" stroke="none"/>
    <text x="522" y="57" fill="#462bb0" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">eval 96% · 1.1s</text>
    <path d="M22 76h636" strokeDasharray="6 6" strokeOpacity=".26" strokeWidth="2"/>

    {/* Station 1: Context + KV Prefix */}
    <rect x="42" y="120" width="122" height="112" rx="16" fill="#ece4ff" strokeWidth="3"/>
    <rect x="56" y="136" width="94" height="26" rx="8" fill="#fff3c4" strokeWidth="2.2"/>
    <text x="103" y="155" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">KV Prefix</text>
    <rect x="56" y="172" width="94" height="44" rx="8" fill="#fffef9" strokeWidth="2.2"/>
    <text x="103" y="200" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="17" fontWeight="700">Tokens + Docs</text>
    <text x="103" y="256" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">Context</text>

    {/* Arrow 1 -> 2 */}
    <path d="M170 176h26m-8-8 8 8-8 8" strokeWidth="3"/>

    {/* Station 2: LLM Core + Tools/RAG */}
    <rect x="202" y="102" width="174" height="164" rx="18" fill="#e3f4ff" strokeDasharray="7 5" strokeWidth="2.6"/>
    <text x="289" y="126" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">Model Router</text>
    <rect x="220" y="138" width="138" height="44" rx="11" fill="#fff3c4" strokeWidth="2.6"/>
    <text x="289" y="166" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Hybrid RAG · RRF</text>
    <rect x="220" y="196" width="138" height="46" rx="11" fill="#dff8e8" strokeWidth="2.6"/>
    <text x="289" y="225" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">MCP Tool Calls</text>

    {/* Arrow 2 -> 3 */}
    <path d="M382 176h26m-8-8 8 8-8 8" strokeWidth="3"/>

    {/* Station 3: Structured Output + Guardrails */}
    <rect x="414" y="114" width="116" height="128" rx="16" fill="#ffe7db" strokeWidth="3"/>
    <text x="472" y="152" textAnchor="middle" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">{'{ JSON }'}</text>
    <rect x="430" y="168" width="84" height="24" rx="8" fill="#dff8e8" strokeWidth="2"/>
    <text x="472" y="185" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="16" fontWeight="700">Cited [1]</text>
    <rect x="430" y="202" width="84" height="24" rx="8" fill="#fffef9" strokeWidth="2"/>
    <text x="472" y="219" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="16" fontWeight="700">Schema OK</text>
    <text x="472" y="266" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="21" fontWeight="700">Guardrails</text>

    {/* Arrow 3 -> 4 */}
    <path d="M536 176h22m-8-8 8 8-8 8" strokeWidth="3"/>

    {/* Station 4: Evals & Traces */}
    <rect x="564" y="128" width="78" height="96" rx="16" fill="#dff8e8" strokeWidth="3"/>
    <path d="M584 180l12 12 24-28" stroke="#1c8a4c" strokeWidth="3.8"/>
    <text x="603" y="249" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">Evals</text>

    {/* Bottom strip */}
    <rect x="48" y="330" width="584" height="52" rx="14" fill="#fff8dc" strokeDasharray="6 5" strokeWidth="2.4"/>
    <text x="340" y="363" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="22" fontWeight="700">
      Prompt Cache · Hybrid Search · MCP Tools · Calibrated Evals
    </text>
  </svg>
}

/** 3 Track cards for Picker Section 07 (viewBox 360×220). */
export function AiTrackArt({kind}: {kind: AiTrackId}) {
  if (kind === 'foundations') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="18" fill="#fffef9"/>
      <rect x="44" y="54" width="74" height="44" rx="10" fill="#ece4ff" strokeWidth="2.4"/>
      <text x="81" y="82" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">Tok 1</text>
      <rect x="128" y="54" width="74" height="44" rx="10" fill="#fff3c4" strokeWidth="2.4"/>
      <text x="165" y="82" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">KV Hit</text>
      <rect x="212" y="54" width="104" height="44" rx="10" fill="#dff8e8" strokeWidth="2.4"/>
      <text x="264" y="82" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">{'{ Schema }'}</text>
      <rect x="64" y="114" width="232" height="32" rx="9" fill="#d9f4ff" strokeWidth="2.2"/>
      <text x="180" y="136" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Stable Prefix → 90% Cheaper</text>
      <text x="180" y="176" textAnchor="middle" fill="#5b3cd6" stroke="none" fontFamily={hand} fontSize="21" fontWeight="700">Tokens · Context · JSON</text>
    </svg>
  }
  if (kind === 'rag-tools') {
    return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="24" y="26" width="312" height="168" rx="18" fill="#fffef9"/>
      <rect x="44" y="48" width="104" height="44" rx="10" fill="#d9f4ff" strokeWidth="2.4"/>
      <text x="96" y="76" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">BM25 + Vec</text>
      <rect x="44" y="102" width="104" height="44" rx="10" fill="#fff3c4" strokeWidth="2.4"/>
      <text x="96" y="130" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">MCP Tools</text>
      <path d="M154 70l28 24M154 124l28-24" strokeWidth="2.6"/>
      <rect x="188" y="64" width="128" height="68" rx="12" fill="#dff8e8" strokeWidth="2.6"/>
      <text x="252" y="94" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">Rerank Top 5</text>
      <text x="252" y="118" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="18" fontWeight="700">Cited Answer</text>
      <text x="180" y="177" textAnchor="middle" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="21" fontWeight="700">Hybrid RAG &amp; Tool Calling</text>
    </svg>
  }
  return <svg viewBox="0 0 360 220" fill="none" stroke="#17232c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="24" y="26" width="312" height="168" rx="18" fill="#fffef9"/>
    <circle cx="96" cy="96" r="38" fill="#dff8e8" strokeWidth="2.8"/>
    <path d="M80 96l12 12 22-24" stroke="#1c8a4c" strokeWidth="3.6"/>
    <rect x="158" y="48" width="156" height="42" rx="10" fill="#ece4ff" strokeWidth="2.4"/>
    <text x="236" y="75" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Bounded ReAct</text>
    <rect x="158" y="102" width="156" height="42" rx="10" fill="#fff3c4" strokeWidth="2.4"/>
    <text x="236" y="129" textAnchor="middle" fill="#17232c" stroke="none" fontFamily={hand} fontSize="19" fontWeight="700">Rubric Evals · CI</text>
    <text x="180" y="177" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="20" fontWeight="700">Memory · Traces · Guardrails</text>
  </svg>
}

/** Compact hand-drawn card art per module (viewBox 160×110). */
export function AiModuleArt({id}: {id: string}) {
  const wrap = (children: React.ReactNode) => (
    <svg className="arch-mod-art" viewBox="0 0 160 110" fill="none" stroke="#17232c" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
  if (id === 'tokens-context-kv') {
    return wrap(<>
      <rect x="14" y="34" width="36" height="36" rx="8" fill="#ece4ff"/>
      <rect x="62" y="34" width="36" height="36" rx="8" fill="#ffdf73"/>
      <rect x="110" y="34" width="36" height="36" rx="8" fill="#d9f4ff"/>
      <path d="M50 52h12M98 52h12"/>
    </>)
  }
  if (id === 'context-engineering') {
    return wrap(<>
      <rect x="26" y="14" width="108" height="24" rx="7" fill="#fff3c4"/>
      <rect x="26" y="44" width="108" height="24" rx="7" fill="#d9f4ff"/>
      <rect x="26" y="74" width="108" height="22" rx="7" fill="#dff8e8"/>
    </>)
  }
  if (id === 'structured-outputs') {
    return wrap(<>
      <rect x="24" y="18" width="112" height="74" rx="14" fill="#dff8e8"/>
      <text x="80" y="64" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="34" fontWeight="700">{'{ }'}</text>
    </>)
  }
  if (id === 'embeddings-chunking') {
    return wrap(<>
      <circle cx="44" cy="40" r="10" fill="#ffdf73"/>
      <circle cx="72" cy="34" r="10" fill="#ffdf73"/>
      <circle cx="56" cy="64" r="10" fill="#ffdf73"/>
      <circle cx="118" cy="70" r="11" fill="#d9f4ff"/>
      <path d="M52 40h10M48 48l6 8" strokeWidth="2.2"/>
    </>)
  }
  if (id === 'hybrid-rag-reranking') {
    return wrap(<>
      <rect x="16" y="20" width="50" height="28" rx="8" fill="#d9f4ff"/>
      <rect x="16" y="62" width="50" height="28" rx="8" fill="#fff3c4"/>
      <path d="M66 34l26 21M66 76l26-21"/>
      <rect x="94" y="36" width="50" height="38" rx="10" fill="#dff8e8"/>
    </>)
  }
  if (id === 'tool-calling-mcp') {
    return wrap(<>
      <circle cx="44" cy="55" r="22" fill="#ece4ff"/>
      <path d="M66 55h28"/>
      <rect x="94" y="24" width="48" height="24" rx="7" fill="#fff3c4"/>
      <rect x="94" y="62" width="48" height="24" rx="7" fill="#dff8e8"/>
      <path d="M80 55v-19h14M80 55v19h14"/>
    </>)
  }
  if (id === 'agent-loops-memory') {
    return wrap(<>
      <circle cx="80" cy="55" r="30" fill="#e3f4ff" strokeDasharray="8 5"/>
      <circle cx="80" cy="25" r="10" fill="#ffdf73"/>
      <circle cx="106" cy="70" r="10" fill="#dff8e8"/>
      <circle cx="54" cy="70" r="10" fill="#ece4ff"/>
    </>)
  }
  if (id === 'llm-evals-observability') {
    return wrap(<>
      <rect x="22" y="20" width="116" height="70" rx="14" fill="#dff8e8"/>
      <path d="M44 68V48m22 20V38m22 30V54m22 14V32" stroke="#1c8a4c" strokeWidth="5"/>
    </>)
  }
  return wrap(<>
    <rect x="14" y="22" width="132" height="66" rx="14" fill="#fff3d6"/>
    <circle cx="42" cy="55" r="12" fill="#ece4ff"/>
    <circle cx="80" cy="55" r="12" fill="#d9f4ff"/>
    <circle cx="118" cy="55" r="12" fill="#dff8e8"/>
    <path d="M54 55h14M92 55h14"/>
  </>)
}
