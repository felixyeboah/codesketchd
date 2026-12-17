/** A quiet page of field notes: the diagram, rather than browser chrome, is the subject. */
export function DiagramPaper({title,number}:{title:string,number:string}) {
  return <g stroke="none">
    <path d="M30 26H638L658 46V412H30Z" fill="#263632" opacity=".06"/>
    <path d="M22 18H630L650 38V404H22Z" fill="#fffdf6" stroke="#c9cdc3" strokeWidth="1.4"/>
    <path d="M630 18v20h20" fill="#eeeee3" stroke="#c9cdc3" strokeWidth="1.4"/>
    <path d="M44 75H628" stroke="#dcded3" strokeWidth="1"/>
    <rect x="44" y="36" width="4" height="23" rx="2" fill="#d4a94f"/>
    <text x="61" y="55" fontFamily="var(--drawn)" fontSize="27" fontWeight="650" fill="#263632">{title}</text>
    <text x="616" y="53" textAnchor="end" fontFamily="var(--mono)" fontSize="11" letterSpacing="1.5" fill="#65716a">FIG. {number}</text>
    <path d="M45 385h24m-24-4h12" stroke="#b7bcb1" strokeWidth="1.2" strokeLinecap="round"/>
  </g>
}
