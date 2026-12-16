import {Fragment} from 'react'

/** Renders inline `code` and **bold** spans cleanly inside prose strings. */
export function RichText({text}: {text: string}) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
  return <>
    {parts.map((part, i) => {
      if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        return <code key={i}>{part.slice(1, -1)}</code>
      }
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return <strong key={i}>{part.slice(2, -2)}</strong>
      }
      return <Fragment key={i}>{part}</Fragment>
    })}
  </>
}
