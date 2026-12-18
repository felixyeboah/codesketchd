import {cover, bot} from '../art/TrackSketch'
import {sketch, node, paper, tile, mark, seal, sheet, blue, gold, coral, mint, lilac} from '../art/ModuleSketch'
import {DiagramPaper} from '../art/DiagramPaper'
import type {AiTrackId} from './types'

const hand = 'var(--drawn)'

/** Hand-drawn sketchbook AI Engineering blueprint (680×440, matching ArchHeroArt/DbHeroArt/FactoryHeroArt). */
export function AiHeroArt({compact = false}: {compact?: boolean}) {
  return <svg
    className={compact ? 'arch-card-art' : 'arch-hero-art'}
    viewBox="0 0 680 440"
    fill="none"
    stroke="#263632"
    strokeWidth="2.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label="Hand-drawn AI Engineering pipeline showing Context and KV Cache, Hybrid RAG and MCP Tools, LLM Router, and Eval and Guardrail Gates"
  >
    <DiagramPaper title="Context → tools → answers" number="07"/>

    {/* Station 1: Context + KV Prefix */}
    <rect x="42" y="120" width="122" height="112" rx="16" fill="#ece9f1" strokeWidth="2.16"/>
    <rect x="56" y="136" width="94" height="26" rx="8" fill="#f6e9be" strokeWidth="1.58"/>
    <text x="103" y="155" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">KV Prefix</text>
    <rect x="56" y="172" width="94" height="44" rx="8" fill="#fffdf6" strokeWidth="1.58"/>
    <text x="103" y="200" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="17" fontWeight="600">Tokens + Docs</text>
    <text x="103" y="256" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="22" fontWeight="600">Context</text>

    {/* Arrow 1 -> 2 */}
    <path d="M170 176h26m-8-8 8 8-8 8" strokeWidth="2.16"/>

    {/* Station 2: LLM Core + Tools/RAG */}
    <rect x="202" y="102" width="174" height="164" rx="18" fill="#e7efec" strokeDasharray="7 5" strokeWidth="1.87"/>
    <text x="289" y="126" textAnchor="middle" fill="#124e78" stroke="none" fontFamily={hand} fontSize="18" fontWeight="600">Model Router</text>
    <rect x="220" y="138" width="138" height="44" rx="11" fill="#f6e9be" strokeWidth="1.87"/>
    <text x="289" y="166" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">Hybrid RAG · RRF</text>
    <rect x="220" y="196" width="138" height="46" rx="11" fill="#e5eedf" strokeWidth="1.87"/>
    <text x="289" y="225" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="19" fontWeight="600">MCP Tool Calls</text>

    {/* Arrow 2 -> 3 */}
    <path d="M382 176h26m-8-8 8 8-8 8" strokeWidth="2.16"/>

    {/* Station 3: Structured Output + Guardrails */}
    <rect x="414" y="114" width="116" height="128" rx="16" fill="#f2e2d5" strokeWidth="2.16"/>
    <text x="472" y="152" textAnchor="middle" fill="#8a3912" stroke="none" fontFamily={hand} fontSize="22" fontWeight="600">{'{ JSON }'}</text>
    <rect x="430" y="168" width="84" height="24" rx="8" fill="#e5eedf" strokeWidth="1.44"/>
    <text x="472" y="185" textAnchor="middle" fill="#124e2b" stroke="none" fontFamily={hand} fontSize="16" fontWeight="600">Cited [1]</text>
    <rect x="430" y="202" width="84" height="24" rx="8" fill="#fffdf6" strokeWidth="1.44"/>
    <text x="472" y="219" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="16" fontWeight="600">Schema OK</text>
    <text x="472" y="266" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="21" fontWeight="600">Guardrails</text>

    {/* Arrow 3 -> 4 */}
    <path d="M536 176h22m-8-8 8 8-8 8" strokeWidth="2.16"/>

    {/* Station 4: Evals & Traces */}
    <rect x="564" y="128" width="78" height="96" rx="16" fill="#e5eedf" strokeWidth="2.16"/>
    <path d="M584 180l12 12 24-28" stroke="#1c8a4c" strokeWidth="2.74"/>
    <text x="603" y="249" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="22" fontWeight="600">Evals</text>

    {/* Bottom strip */}
    <path d="M60 324H620" stroke="#dcded3" strokeWidth="1.2"/>
    <text x="340" y="363" textAnchor="middle" fill="#263632" stroke="none" fontFamily={hand} fontSize="22" fontWeight="600">
      Prompt Cache · Hybrid Search · MCP Tools · Calibrated Evals
    </text>
  </svg>
}

/** 3 Track cards for Picker Section 07 (viewBox 360×220). */
export function AiTrackArt({kind}: {kind: AiTrackId}) {
  if (kind === 'foundations') return cover(<>
    {bot(89,51)}
    <path d="M30 67V41h23m71 0h25v26m-7-7 7 7 7-7"/>
    {['A','B','C'].map((v,i)=><g key={v}>{tile(14+i*34,71,29,21,[gold,mint,blue][i])}{mark(28+i*34,82,v,15)}</g>)}
    {tile(135,71,29,21,lilac)}{mark(149,82,'D',15)}
  </>,lilac)
  if (kind === 'rag-tools') return cover(<>
    {sheet(24,12,blue)}{sheet(41,19)}
    <circle cx="103" cy="47" r="28" fill={mint}/>
    <path d="M123 67l23 21" strokeWidth="10"/><path d="M123 67l23 21" stroke={gold} strokeWidth="5"/>
    <path d="M88 40h27m-27 13h17" strokeWidth="4"/>
  </>)
  return cover(<>
    {bot(50,55)}{tile(90,13,65,77)}
    {[30,50,70].map(y=><path key={y} d={`M99 ${y}l4 4 8-10m8 6h23`}/>)}
    {seal(145,78)}
  </>,mint)

}

/** Compact hand-drawn card art per module (viewBox 160×110). */
export function AiModuleArt({id}: {id: string}) {
  if (id === 'tokens-context-kv') return sketch(<>
    {tile(11,25,46,33,blue)}{mark(34,41,'tea')}{tile(62,25,42,33,gold)}{mark(83,41,'pot')}{tile(109,25,36,33,mint)}{mark(127,41,'!')}
    <path d="M14 65v9h87v-9M58 75v15h39l-6-6m6 6-6 6"/>{mark(119,89,'KV',17)}
  </>)
  if (id === 'context-engineering') return sketch(<>
    {sheet(34,13,lilac)}{sheet(50,22,blue)}{sheet(66,30)}
    <path d="M74 58h40" stroke={gold} strokeWidth="9"/><path d="M74 58h40M25 37l-10-4m10 16H12"/>
  </>)
  if (id === 'structured-outputs') return sketch(<>
    {tile(26,15,100,79)}{mark(75,56,'{ }',38)}
    <path d="M69 47h13m-13 11h9m-9 10h13"/>{seal(123,79)}
  </>)
  if (id === 'embeddings-chunking') return sketch(<>
    {sheet(11,18)}<path d="M7 54h68" strokeDasharray="4 5"/>
    <path d="M79 54h16l-6-6m6 6-6 6"/>
    {node(111,31,blue,'',8)}{node(131,22,blue,'',7)}{node(135,42,blue,'',6)}
    {node(108,77,gold,'',7)}{node(128,84,gold,'',9)}{node(136,65,gold,'',6)}
  </>)
  if (id === 'hybrid-rag-reranking') return sketch(<>
    {sheet(17,15,blue)}{sheet(38,25)}
    <circle cx="94" cy="48" r="29" fill={gold}/><circle cx="94" cy="48" r="22" fill={paper}/>
    <path d="M115 69l24 23" strokeWidth="10"/><path d="M115 69l24 23" stroke={coral} strokeWidth="5"/>
    <path d="M82 40h24m-24 9h17m-17 9h10"/>
  </>)
  if (id === 'tool-calling-mcp') return sketch(<>
    {tile(12,28,65,54,blue)}{mark(44,55,'</>',23)}
    <path d="M77 55h14m26-12v-9a18 18 0 0 0-21-18l10 12-11 10-11-10a18 18 0 0 0 20 22l24 38q11 9 16-4Z" fill={gold}/>
    <circle cx="135" cy="81" r="3" fill={paper}/>
  </>)
  if (id === 'agent-loops-memory') return sketch(<>
    <path d="M36 48a45 41 0 0 1 82-16l-15-5m15 5 1-15M124 63a45 41 0 0 1-82 15l15 5m-15-5-1 16"/>
    {tile(54,36,52,38,lilac)}<path d="M68 49v6m23-6v6m-18 8h13M80 35v-9"/>
    {node(36,50,gold,'',8)}{node(124,61,mint,'',8)}
  </>)
  if (id === 'llm-evals-observability') return sketch(<>
    {tile(19,21,113,69)}
    <path d="M31 78V59h14v19zm25 0V46h14v32zm25 0V36h14v42Z" fill={blue}/>
    <path d="M26 49h96" strokeDasharray="5 5"/>{seal(124,29)}
  </>)
  if (id === 'capstone-ai-system') return sketch(<>
    <path d="M40 31h39v49h39M40 80h39V31h39"/>
    {node(32,31,blue,'?')}{node(32,80,lilac,'+',15)}{node(79,55,gold,'AI',21)}
    {seal(126,31)}{node(126,80,mint,'{}')}
  </>)
  return sketch(node(80,55,paper,"?",22))
}
