import type {MouseEvent, ReactNode} from 'react'

// Keep the celebration local to the pressed icon and out of the reader's way.
export function celebrate(event: MouseEvent<HTMLButtonElement>) {
  if (!event.detail || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const sparks=event.currentTarget.querySelector('.sparks')
  if (!sparks) return
  sparks.getAnimations().forEach(a=>a.cancel())
  sparks.animate([
    {transform:'scale(.9) rotate(-10deg)', opacity:0},
    {transform:'scale(1.15) rotate(-4deg)', opacity:1, offset:.35},
    {transform:'scale(1.5) rotate(6deg)', opacity:0},
  ],{duration:290, easing:'ease-out'})
}

export function Sparks({children}:{children:ReactNode}) {
  return <span className="spark-icon">{children}
    <svg aria-hidden="true" viewBox="0 0 80 80" className="sparks" fill="#ffcd42"
      stroke="#17232c" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 9l3 7 7 1-6 4 1 7-6-4-7 3 3-7-5-5 7 1Z"/>
      <path d="M61 7q1 9 9 10-8 2-9 10-2-8-9-10 7-1 9-10Z" fill="#61ddf3"/>
      <path d="M58 53l3 6 7 1-6 4 1 7-6-4-7 3 3-7-5-5 7 1Z" fill="#ff926d"/>
      <path d="M17 53q2 9 9 10-8 2-9 9-1-7-9-9 8-1 9-10Z"/>
      <path d="M6 38l9 1m49 2 8-3M40 7l-2 8m2 50 1 9" stroke="var(--ink)" strokeWidth="3"/>
    </svg>
  </span>
}
