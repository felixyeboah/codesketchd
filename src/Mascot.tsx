// Mascot artwork sizes (each SVG's viewBox). With width and height on the tag the
// browser reserves the right box before the file arrives; CSS still sets the size.
const sizes: Record<string, [number, number]> = {
  '/gopher.svg': [60, 53], '/crab.svg': [76, 62], '/snake.svg': [90, 84], '/octopus.svg': [84, 74],
  '/duck.svg': [84, 74], '/owl.svg': [84, 74], '/fox.svg': [84, 74], '/wolf.svg': [84, 74], '/iguana.svg': [84, 74], '/notebook.svg': [56, 56],
}

export function Mascot({src}: {src: string}) {
  const [width, height] = sizes[src] ?? []
  return <img src={src} width={width} height={height} alt=""/>
}
