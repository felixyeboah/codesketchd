// A control whose text changes (Run / Running, Show / Hide) keeps the width of its
// longest label: every label sits in the same grid cell and only the current one shows,
// so the control and its neighbours never move when the text swaps.
export function Labels({current, all}: {current: string, all: string[]}) {
  return <span className="labels">
    {[...new Set([...all, current])].map(label => <span key={label} data-current={label === current || undefined} aria-hidden={label !== current || undefined}>{label}</span>)}
  </span>
}
