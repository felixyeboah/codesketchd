import {useState} from 'react'
import {Command} from './Workbench'
import {projectFiles} from './files'

export const htmlCssFiles: [string, string][] = [
  ['index.html', 'Start here. The home page uses semantic landmarks (<header>, <main>, <section>, <footer>) and loads the three stylesheets in cascade order: tokens, layout, then components.'],
  ['menu.html', 'A second page sharing the exact same header, footer and CSS files—plus a responsive menu grid and an accessible pickup order form with linked labels.'],
  ['styles/tokens.css', 'One source of truth for colors, spacing and radii using :root custom properties, plus an automatic dark-mode override inside @media (prefers-color-scheme: dark).'],
  ['styles/layout.css', 'Sets box-sizing: border-box everywhere, pins the sticky header, builds the auto-fit CSS Grid and collapses the nav bar cleanly on narrow phones.'],
  ['styles/components.css', 'Styles reusable building blocks—hero banner, menu cards, absolute price badges, hover transitions, keyboard focus rings and reduced-motion fallbacks.'],
]

export const htmlCssLessons = [
  {
    title: 'Your first café website',
    intro: 'Start with clean semantic HTML and a tidy folder layout, preview it in your browser, then save your first Git commit.',
    task: 'Add a fourth morning special card to index.html, preview it locally, and save a Git commit.',
    result: '4 cards lined up automatically in the responsive grid, tracked in Git.',
  },
  {
    title: 'Design tokens & stylesheets',
    intro: 'Split one big style block into three purposeful stylesheets: tokens, layout, and components. Change one token to retheme every page at once.',
    task: 'Change --accent in styles/tokens.css and watch both index.html and menu.html update together.',
    result: 'Prices, buttons and focus rings switch theme across both pages from one edit.',
  },
  {
    title: 'Multi-page responsive café',
    intro: 'Link pages cleanly, test mobile breakpoints and keyboard Tab navigation, and check how your static site is ready to deploy anywhere.',
    task: 'Open menu.html, test the form validation with an empty name, and resize the window below 560px.',
    result: 'The header stacks cleanly on mobile and the form blocks empty submissions.',
  },
]

function LiveCafePreview() {
  const [page, setPage] = useState<'index.html' | 'menu.html'>('index.html')
  const [dark, setDark] = useState(false)
  const files = projectFiles('html-css')
  const rawHtml = files[page] ?? ''
  const combinedCss = [
    files['styles/tokens.css'] ?? '',
    files['styles/layout.css'] ?? '',
    files['styles/components.css'] ?? '',
    dark ? ':root{--bg:#151921;--surface:#1e2430;--paper:#2a2442;--ink:#f3f5f8;--muted:#b3bdc8;--accent:#b49eff;--accent-ink:#151921;}' : '',
  ].join('\n')
  const inlined = rawHtml
    .replace(/<link[^>]+styles\/[^>]+>\s*/g, '')
    .replace('</head>', `<style>${combinedCss}</style></head>`)
  return <div className="project-code">
    <div>
      Live preview · {page}
      <span className="preview-tabs">
        <button aria-pressed={page==='index.html'} onClick={()=>setPage('index.html')}>index.html</button>
        <button aria-pressed={page==='menu.html'} onClick={()=>setPage('menu.html')}>menu.html</button>
        <button aria-pressed={dark} onClick={()=>setDark(!dark)}>{dark?'Light':'Dark'}</button>
      </span>
    </div>
    <iframe className="web-preview cafe-preview" sandbox="" srcDoc={inlined} title="Sketch Café static site preview"/>
  </div>
}

export function WebProjectStage({level}: {level: number}) {
  if (level === 0) {
    return <>
      <LiveCafePreview/>
      <h2>Start with one clean folder</h2>
      <p>A static website needs no build tool or compiler to begin. Keep your HTML pages at the folder root (<code>index.html</code>, <code>menu.html</code>) and place stylesheets inside <code>styles/</code> so relative paths stay short and predictable.</p>
      <p>Unzip <code>cafe-html-css.zip</code>, open <code>index.html</code> in your browser, or start a tiny local web server from a terminal so relative links behave just like production hosting.</p>
      <Command label="Preview locally with a static server">{'cd cafe-html-css\npython3 -m http.server 8000'}</Command>
      <p>Visit <code>http://127.0.0.1:8000</code> and click between Home and Menu. Every browser has built-in DevTools (<kbd>F12</kbd> or right-click → Inspect) where you can hover over any box to inspect its margin, border and padding live.</p>
    </>
  }
  if (level === 1) {
    return <>
      <LiveCafePreview/>
      <h2>Separate tokens, layout, and components</h2>
      <p>Notice the order of the three <code>&lt;link rel="stylesheet"&gt;</code> tags inside <code>&lt;head&gt;</code>. Because CSS follows the cascade, loading <code>tokens.css</code> first makes custom properties like <code>--accent</code> and <code>--paper</code> available to both <code>layout.css</code> and <code>components.css</code>.</p>
      <ul>
        <li><code>styles/tokens.css</code> — palette, dark mode via <code>@media (prefers-color-scheme: dark)</code>, spacing and border radius.</li>
        <li><code>styles/layout.css</code> — <code>box-sizing: border-box</code> reset, sticky header, flex bar and auto-fit grid tracks.</li>
        <li><code>styles/components.css</code> — reusable cards, badges, buttons, focus rings and <code>prefers-reduced-motion</code>.</li>
      </ul>
      <p>Try toggling Light and Dark in the preview above. Only six custom properties change—every card, heading, form field and button adapts automatically.</p>
    </>
  }
  return <>
    <LiveCafePreview/>
    <h2>Responsive layout, accessibility, and shipping</h2>
    <p>Switch the preview above to <code>menu.html</code>. Both pages share one CSS system, so fixing a button focus ring or grid gap in <code>styles/</code> improves the entire site at once.</p>
    <p>Before publishing a static site, run through three fast checks in your browser:</p>
    <ol>
      <li><strong>Narrow screen check:</strong> resize the window below <code>560px</code>. The flex header switches to <code>flex-direction: column</code> and the grid collapses to a single column with zero horizontal scroll.</li>
      <li><strong>Keyboard check:</strong> press <kbd>Tab</kbd> through every link, input and button. Every interactive control shows a clear <code>:focus-visible</code> outline.</li>
      <li><strong>Form check:</strong> try submitting the pickup form with an empty name. Native HTML <code>required</code>, <code>min</code> and <code>max</code> attributes catch bad input before any backend even sees it.</li>
    </ol>
    <Command label="Commit your site to Git">{'git init\ngit add .gitignore README.md index.html menu.html styles\ngit commit -m "Build responsive Sketch Café site"'}</Command>
    <p>Because the project is pure HTML and CSS, you can deploy the folder directly to GitHub Pages, Cloudflare Pages or Vercel with zero build step.</p>
  </>
}
