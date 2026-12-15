import type {ExtraChapter} from '../more/types.ts'

export const chapters2: ExtraChapter[] = [
  {
    title: 'Hello, CSS!',
    description: 'Paint your café page with color and craft. Write your first style rules, name reusable pieces and learn which rule wins.',
    lessons: [
      {
        title: 'Write your first style rule',
        idea: 'HTML builds the café sign, but every word starts plain black and white. A CSS rule lets you paint both the text and its backdrop.',
        labels: ['Pick tag', 'Set color', 'Styled sign'],
        board: ['page style', 'machine color', 'screen Sunbeam'],
        steps: [
          'Open a `<style>` block so the browser knows you are writing CSS rules rather than visible café text.',
          'Name the element you want to style, like `h1`, then place `property: value;` pairs inside curly braces `{ }`.',
          'The browser matches each selector to the HTML below and paints the heading purple on a warm cream bar.',
        ],
        code: `<style>
  h1 {
    color: #5b3cd6;
    background: #f6efe2;
  }
  p {
    color: #5c4a3d;
  }
</style>
<h1>Sunbeam Café</h1>
<p>Fresh buns and hot tea from 7am.</p>`,
        output: 'Purple Sunbeam Café heading on a warm cream bar above brown café hours',
        task: 'Change the `h1` text color to `#b5452e` and give the `p` rule a soft cream `background` of `#fff6e8`. Notice how each rule only changes the elements its selector names.',
        question: 'In the CSS rule `h1 { color: #5b3cd6; }`, what job does `h1` perform?',
        choices: [
          'It is the selector that chooses which HTML elements receive the styles.',
          'It is a property that changes how large the heading appears.',
          'It prints the literal letters h1 onto the finished webpage.',
        ],
        answer: 0,
        why: 'The part before `{` is the selector. It tells the browser which elements to target, while the declarations inside `{ }` describe how those elements should look.',
        reading: [
          'How does a CSS rule find the right element?',
          'Think of CSS as a set of painting instructions taped beside the blueprint of your café. Each rule starts with a selector, which names the elements you want to reach, followed by a declaration block wrapped in curly braces. Inside those braces, every line pairs a property name like `color` with a value like `#5b3cd6`, separated by a colon and ended with a semicolon. When the browser builds the page, it walks the HTML and applies every matching rule automatically.',
          'Forgetting the semicolon at the end of a declaration can break the line right after it because the browser runs two properties together. If a style mysteriously stops working, check for a missing `;` or an unclosed `}` just above it.',
          'What happens if you add a second `<h1>` at the bottom of this snippet?',
          'Because `h1` is an element selector, the browser paints every `<h1>` on the page with the same purple text and cream background—no extra CSS required.',
        ],
        experiment: [
          'color: #5b3cd6;',
          'color: #b5452e;',
          'Changing the hex color inside the `h1` rule repaints only the heading text while the warm cream background and paragraph stay untouched.',
          'Rust-red Sunbeam Café heading on a warm cream bar above brown café hours',
        ],
        notes: [
          ['Open a `<style>` element to hold CSS rules inside this HTML page.', 'Block', 'CSS rules', 'Keeping styles inside `<style>` lets the browser parse them as styling instructions instead of printing them as page text.', 'Delete `<style>` and `</style>` and the browser prints the raw CSS lines right onto the café sign.'],
          ['Select every `<h1>` element and open its declaration block.', 'Selector', 'h1', 'An element selector matches by tag name, so one short rule can style a whole category of headings.', 'Change `h1` to `h2` and the rule stops matching `<h1>Sunbeam Café</h1>`.'],
          ['Set the heading’s foreground text color to rich violet.', 'color', '#5b3cd6', '`color` always controls text color, not the box behind it. Separating text and backdrop keeps both easy to adjust.', 'Swap `#5b3cd6` for `#1d4ed8` to shift the café sign to cobalt blue.'],
          ['Paint a warm cream bar behind the heading text.', 'background', '#f6efe2', 'Because `<h1>` spans the full width of its container, its background fills a crisp horizontal banner behind the title.', 'Change `#f6efe2` to `#fde68a` for a bright honey-gold header strip.'],
          ['Close the `h1` rule so the next selector starts cleanly.', 'End rule', 'h1 styled', 'Every opening `{` needs a matching `}` so the browser knows where one element’s styles stop and the next rule begins.', 'Remove this `}` and the `p` rule below gets swallowed and ignored.'],
          ['Start a second rule targeting every `<p>` paragraph.', 'Selector', 'p', 'Writing separate rules for headings and body copy lets you build clear visual hierarchy across the page.', 'Change `p` to `h1, p` to share a single declaration across both tags at once.'],
          ['Give the opening-hours line a warm espresso-brown ink.', 'color', '#5c4a3d', 'A slightly softer dark brown pairs gently with cream backgrounds while staying crisp and readable.', 'Replace `#5c4a3d` with `#0f766e` to style the hours in deep tea-leaf teal.'],
          ['Close the `p` rule.', 'End rule', 'p styled', 'With both rules closed, the stylesheet has two complete instructions ready for the HTML below.', 'Add `background: #fff6e8;` just above this brace to give the paragraph its own tint.'],
          ['Close the `<style>` block and return to normal HTML content.', 'End block', 'Styles ready', 'Everything after `</style>` is treated as visible markup that the rules above will decorate.', 'Move `</style>` below the `<h1>` tag and the heading disappears because the browser tries to parse it as CSS.'],
          ['Render the main café heading that matches the `h1` rule.', 'Element', 'Sunbeam Café', 'HTML carries the meaning of the title while CSS handles its purple ink and cream backdrop.', 'Change the words inside `<h1>` to your own café name—the styling stays intact.'],
          ['Render the café hours paragraph styled by the `p` rule.', 'Preview', 'Purple Sunbeam Café heading on a warm cream bar above brown café hours', 'Keeping content and style separate means you can update opening hours without touching a single line of CSS.', 'Add a second `<p>Closed Sundays.</p>` underneath and watch it inherit the same brown color automatically.'],
        ],
      },
      {
        title: 'Target reusable classes and IDs',
        idea: 'Two menu cards should share one look while the daily banner stands alone. Classes style reusable groups; an ID names one spot.',
        labels: ['Name parts', 'Dot or hash', 'Styled menu'],
        board: ['record #banner .card', 'groups', 'screen Specials'],
        steps: [
          'Give one unique landmark an `id="banner"` attribute and target it in CSS with a `#banner` hash selector.',
          'Give multiple menu items the same `class="card"` attribute and style all of them together with a `.card` dot selector.',
          'The banner renders as one dark-roast strip while every `.card` below shares the warm cream pastry-card look.',
        ],
        code: `<style>
  #banner {
    background: #2f241f;
    color: #fff6e8;
  }
  .card {
    background: #f9f1e1;
    color: #2f241f;
  }
</style>
<h2 id="banner">Morning Specials</h2>
<p class="card">Cardamom Bun — 3 coins</p>
<p class="card">Ginger Tea — 2 coins</p>`,
        output: 'Dark roast Morning Specials banner above two matching cream special cards',
        task: 'Add a third special `<p class="card">Oat Cookie — 2 coins</p>` below Ginger Tea. Then add a second class name like `class="card"` on another item to confirm every `.card` updates together.',
        question: 'When should you reach for a `.class` selector instead of an `#id` selector?',
        choices: [
          'When you want a style that only works on headings.',
          'When you want to reuse the same style on several elements across the page.',
          'When you want to avoid writing curly braces in CSS.',
        ],
        answer: 1,
        why: 'An `id` should be unique to one element on the page, whereas a `class` can be attached to as many elements as you like—even mixing multiple classes on one tag.',
        reading: [
          'Why not style everything with element tags or IDs?',
          'Element selectors like `p` are great for broad defaults, yet a real café page has many different paragraphs: prices, stories, allergy notes and opening hours. A `class` lets you invent meaningful labels like `.card` or `.sold-out` and apply them wherever needed without affecting every `<p>` on the site. An `id` like `#banner` works like a street address: it points to one specific element, which is also handy for in-page anchor links and form labels.',
          'In HTML, you write `class="card"` and `id="banner"` without punctuation. The dot (`.`) and hash (`#`) belong only in the CSS selector. Typing `class=".card"` in HTML breaks the match because the browser looks for a literal dot in the name.',
          'Can a single HTML element belong to more than one class at the same time?',
          'Yes! Separate class names with a space, such as `class="card featured"`. The element receives rules from both `.card` and `.featured`.',
        ],
        experiment: [
          'class="card">Ginger',
          'class="tea">Ginger',
          'Renaming the second paragraph’s class disconnects it from `.card`, so only the Cardamom Bun keeps the warm cream card styling.',
          'Dark roast banner above one cream bun card and plain unstyled Ginger Tea text',
        ],
        notes: [
          ['Open the `<style>` block for the café specials board.', 'Block', 'CSS rules', 'Defining both `#banner` and `.card` in one place lets you see the whole palette at a glance.', 'Add a rule for `body` at the top if you want to tint the entire page behind the cards.'],
          ['Target the single element carrying `id="banner"`.', 'ID selector', '#banner', 'The `#` prefix tells CSS to look for a matching `id` attribute rather than a tag name or class.', 'Change `#banner` to `.banner` and the dark styling vanishes because the HTML uses `id`, not `class`.'],
          ['Fill the banner with deep espresso brown.', 'background', '#2f241f', 'A dark banner anchors the top of the menu and draws a visitor’s eye straight to the headline.', 'Try `#3b2f63` for a deep plum evening-specials banner.'],
          ['Switch the banner text to warm cream so it stays legible on dark brown.', 'color', '#fff6e8', 'Whenever you darken a background, lightening the text preserves comfortable reading contrast.', 'Remove this line and the dark default text nearly disappears into the espresso background.'],
          ['Close the `#banner` rule.', 'End rule', '#banner styled', 'Only the unique banner receives these dark header colors.', 'Add `letter-spacing: 0.04em;` above this brace to give the banner letters extra poise.'],
          ['Target every element carrying `class="card"`.', 'Class selector', '.card', 'The leading `.` marks a reusable class so any number of menu rows can share one look.', 'Rename `.card` to `.special` here and in both `<p>` tags to see how arbitrary class names are.'],
          ['Paint a soft parchment tint behind each special card.', 'background', '#f9f1e1', 'A subtle warm fill groups each item visually without competing with the dark banner above.', 'Change `#f9f1e1` to `#e8f5ee` for a fresh mint-tea card tint.'],
          ['Use espresso-brown text on the cream cards to tie them to the banner.', 'color', '#2f241f', 'Echoing the banner’s background color as the cards’ text color makes the whole board feel cohesive.', 'Swap `#2f241f` for `#5b3cd6` to highlight every special in violet ink.'],
          ['Close the `.card` rule.', 'End rule', '.card styled', 'One compact class definition now controls every card you add to the menu.', 'Add `padding: 8px 12px;` above this brace to give every card comfortable inner room.'],
          ['Close the `<style>` section.', 'End block', 'Styles ready', 'Now the browser reads the HTML structure and attaches each matching selector.', 'Keep `<style>` near the top so rules are ready before the markup is rendered.'],
          ['Create the unique `Morning Specials` heading with `id="banner"`.', 'Banner', 'Morning Specials', 'Using `id` documents that there is only one main specials banner in this section.', 'Change `id="banner"` to `class="card"` and the heading adopts the light card look instead.'],
          ['Render the first reusable menu card for Cardamom Bun.', 'Card 1', 'Cardamom Bun — 3 coins', 'Attaching `class="card"` pulls in the parchment background and espresso text automatically.', 'Remove `class="card"` from this line to compare styled and unstyled menu rows side by side.'],
          ['Render a second menu card sharing the exact same `.card` class.', 'Preview', 'Dark roast Morning Specials banner above two matching cream special cards', 'Reusing one class guarantees both items stay visually consistent whenever you tweak `.card`.', 'Duplicate this line for a third pastry and watch it pick up the styling immediately.'],
        ],
      },
      {
        title: 'Cascade and specificity',
        idea: 'When two CSS rules paint the same café sign in different colors, the browser never guesses. Order and specificity decide the winner.',
        labels: ['Read order', 'Weigh score', 'Winner paints'],
        board: ['stack p .note #vip', 'test #vip', 'check'],
        steps: [
          'When two declarations have the exact same selector weight, the cascade lets the later one win—just like fresh chalk written over old chalk.',
          'When selectors differ in precision, specificity overrides source order: `#id` beats `.class`, and `.class` beats an element tag like `p`.',
          'Even though `#vip` sits first in the stylesheet, its ID weight wins the contest and paints the notice violet.',
        ],
        code: `<style>
  #vip {
    color: #7c3aed;
  }
  .note {
    color: #0f766e;
  }
  p {
    color: #b45309;
    color: #9a3412;
  }
</style>
<p id="vip" class="note">House Roast — Free Refill</p>`,
        output: 'Violet House Roast — Free Refill notice where the #vip ID beats .note and p',
        task: 'Remove `id="vip"` from the `<p>` tag to watch `.note` win with teal. Next remove `class="note"` too so the second `color` inside `p` takes over.',
        question: 'An element `<p id="vip" class="note">` matches rules for `p`, `.note`, and `#vip` (in that order or any other). Which rule sets its `color`?',
        choices: [
          'The `p` rule, because it sits lowest in the stylesheet.',
          'The `.note` rule, because classes always override IDs.',
          'The `#vip` rule, because an ID selector has higher specificity than a class or tag.',
        ],
        answer: 2,
        why: 'Specificity is checked before source order. One ID selector outranks any number of class or element selectors, no matter where `#vip` appears in the file.',
        reading: [
          'How does the browser break ties between competing rules?',
          'Think of CSS resolution as a two-step referee. First, it checks specificity—a three-part score counting `(IDs, classes, tags)`. Our `#vip` rule scores `(1, 0, 0)`, `.note` scores `(0, 1, 0)`, and `p` scores `(0, 0, 1)`. Higher weight wins immediately regardless of line order. Second, if two rules tie on specificity, the cascade applies: whichever declaration appears later in the stylesheet overwrites the earlier one.',
          'Because ID selectors have such heavy specificity, styling everything with `#id` makes later overrides painful and tempts beginners into slapping `!important` everywhere. Keeping everyday styles on simple `.class` selectors keeps your stylesheet calm and easy to override.',
          'Which selector wins on `<p class="note">`: `p.note` or `.note`?',
          '`p.note` wins! It scores `(0, 1, 1)`—one class plus one tag—which edges out `.note` at `(0, 1, 0)`.',
        ],
        experiment: [
          'id="vip" ',
          '',
          'Removing `id="vip"` drops the ID rule out of the contest. Now `.note` beats `p`, so the notice turns teal even though `p` appears later.',
          'Teal House Roast — Free Refill notice styled by the .note class rule',
        ],
        notes: [
          ['Open the `<style>` block containing three competing rules.', 'Block', '3 rules', 'Placing `#vip` at the top and `p` at the bottom tests whether order or specificity wins.', 'Keep DevTools in mind: real browsers show losing declarations struck through so you can trace conflicts.'],
          ['Declare an ID selector for `#vip`, scoring `(1, 0, 0)`.', 'ID rule', '#vip', 'An ID selector carries the highest weight among these three rules.', 'Change `#vip` to `.vip` and its weight drops to a class tie with `.note`.'],
          ['Request violet text from the `#vip` rule.', 'color', '#7c3aed', 'Because `#vip` has the top specificity score, this violet color wins the whole contest.', 'Change `#7c3aed` to `#db2777` to prove `#vip` is really the rule in charge.'],
          ['Close the `#vip` rule.', 'End rule', 'weight (1,0,0)', 'Even though this rule finishes early, its specificity beats every rule below it.', 'Delete lines 2 through 4 to let `.note` step into first place.'],
          ['Declare a class selector `.note`, scoring `(0, 1, 0)`.', 'Class rule', '.note', 'A class selector outranks plain tag selectors like `p`, yet loses to an `#id`.', 'Change `.note` to `p.note` to raise its score to `(0, 1, 1)`—still below `#vip`.'],
          ['Request teal text from the `.note` rule.', 'color', '#0f766e', 'This declaration stays on standby whenever `#vip` is present, and takes over the moment `#vip` is gone.', 'Add `background: #ecfeff;` right below this line—non-conflicting properties from `.note` still apply!'],
          ['Close the `.note` rule.', 'End rule', 'weight (0,1,0)', 'Remember that specificity resolves property by property, not whole rule by whole rule.', 'Add `font-weight: 700;` inside `.note` and watch the violet `#vip` text turn bold too.'],
          ['Declare an element selector `p`, scoring `(0, 0, 1)`.', 'Tag rule', 'p', 'Tag selectors have the lowest weight here, making them ideal for gentle page-wide defaults.', 'Even moving `p` to the very bottom cannot make it beat `.note` or `#vip`.'],
          ['Set an amber color inside `p` that will be immediately overwritten on the next line.', 'color (1st)', '#b45309', 'Within the same selector, both `color` lines tie on specificity, so the browser keeps reading.', 'Delete the line below this one to let amber become the active fallback color for `p`.'],
          ['Set a deeper rust color right after amber inside the same `p` rule.', 'color (2nd)', '#9a3412', 'When specificity ties, the cascade lets the later declaration win.', 'Swap the order of these two `color` lines to flip which fallback color wins when `id` and `class` are removed.'],
          ['Close the `p` rule.', 'End rule', 'weight (0,0,1)', 'All three rules now compete to paint the single paragraph below.', 'Add a second `#vip { color: #16a34a; }` right after this brace—same ID weight, later position, so green would win!'],
          ['Close the `<style>` block.', 'End block', 'Rules loaded', 'Now the browser matches all three rules against the element’s tag, class and ID.', 'Every rule that matches contributes its non-conflicting properties while winners resolve clashes.'],
          ['Render the notice carrying tag `p`, `id="vip"`, and `class="note"`.', 'Preview', 'Violet House Roast — Free Refill notice where the #vip ID beats .note and p', 'Because `#vip` outranks `.note` and `p`, the final text renders in violet.', 'Add a second plain `<p>House Roast — Free Refill</p>` below to see the winning rust color from `p`.'],
        ],
      },
    ],
  },
  {
    title: 'Color, type & units',
    description: 'Mix clear, readable café palettes, shape welcoming typography and size boxes with flexible units.',
    lessons: [
      {
        title: 'Pick colors with hex and HSL',
        idea: 'A menu should feel warm and stay legible across the room. Hex codes pin down exact shades, while HSL lets you tune contrast.',
        labels: ['Pick hue', 'Tune light', 'Clear contrast'],
        board: ['record #7c5cff hsl', 'machine light', 'cup'],
        steps: [
          'Write `hsl(hue saturation% lightness%)` to pick a color family by angle (0–360) and adjust how bright or muted it feels.',
          'Write a 6-digit hex code like `#7c5cff` when you want a compact exact color from a brand palette.',
          'Pair very light surfaces with deep ink—and vivid badges with crisp white—so every café label has strong contrast.',
        ],
        code: `<style>
  .sign {
    background: hsl(252 60% 96%);
    color: hsl(252 38% 22%);
  }
  .badge {
    background: #7c5cff;
    color: #ffffff;
  }
</style>
<div class="sign">
  <strong class="badge">NEW</strong> Matcha Oat Latte
</div>`,
        output: 'Deep plum Matcha Oat Latte label on soft lavender with a bright violet NEW badge',
        task: 'Shift the hue `252` in both `hsl(...)` calls to `155` (mint-matcha green) and change `#7c5cff` to `#15803d`. Notice how keeping the same lightness numbers preserves readable contrast.',
        question: 'In `hsl(252 38% 22%)`, which number should you lower or raise to make the exact same purple lighter or darker?',
        choices: [
          'The first number (`252`), which rotates around the color wheel.',
          'The second number (`38%`), which controls how vivid or gray the color is.',
          'The third number (`22%`), which controls lightness from black (`0%`) to white (`100%`).',
        ],
        answer: 2,
        why: 'HSL stands for Hue, Saturation, Lightness. Changing lightness moves smoothly between dark ink and pale tint without losing the color’s hue.',
        reading: [
          'Why do designers love HSL alongside hex codes?',
          'A hex code like `#7c5cff` packs red (`7c`), green (`5c`) and blue (`ff`) into six base-16 characters—compact and universal, yet hard to tweak in your head. HSL speaks the way human eyes think: pick a hue angle (`0` red, `120` green, `252` violet), dial saturation for richness, then split lightness high (`96%`) for a gentle background and low (`22%`) for crisp ink. That lightness gap is the heart of accessible color contrast.',
          'Low contrast—like pale gray text on cream—looks faint on sunny phone screens and fails accessibility checks. Aim for a big lightness jump between `background` and `color` (at least a 4.5:1 contrast ratio for normal text).',
          'How can you make a semi-transparent version of `hsl(252 60% 96%)`?',
          'Add a slash and an alpha percentage at the end, like `hsl(252 60% 96% / 80%)`. Lower alpha lets whatever sits behind the box shine gently through.',
        ],
        experiment: [
          'hsl(252 38% 22%)',
          'hsl(252 38% 82%)',
          'Raising lightness from `22%` to `82%` washes out the text against the pale lavender background, showing why contrast matters for readability.',
          'Faint pale-lavender Matcha Oat Latte text that is hard to read beside the violet NEW badge',
        ],
        notes: [
          ['Open the `<style>` block for the seasonal drink banner.', 'Block', 'Color rules', 'Combining HSL and hex in one stylesheet is completely normal—pick whichever format makes an edit easiest.', 'Try adding `padding: 12px;` to `.sign` later to give the drink label extra breathing room.'],
          ['Select the `.sign` container holding the drink announcement.', 'Selector', '.sign', 'Styling the wrapper sets a shared background and default text color for everything inside it.', 'Any child inside `.sign` inherits its `color` unless a more specific rule overrides it.'],
          ['Paint a soft lavender backdrop using `hsl()` at `96%` lightness.', 'background', 'hsl(252 60% 96%)', 'High lightness (`96%`) produces a whisper-soft tint that stays friendly behind dark ink.', 'Change `252` to `35` to warm the backdrop into a soft butter-croissant cream.'],
          ['Set the drink name to deep plum using the same `252` hue at `22%` lightness.', 'color', 'hsl(252 38% 22%)', 'Sharing the `252` hue ties ink and paper together while the 74-point lightness gap keeps contrast sharp.', 'Lower `22%` to `12%` for near-black plum ink with even stronger contrast.'],
          ['Close the `.sign` rule.', 'End rule', '.sign styled', 'With surface and ink paired from the same hue family, the label looks intentional right away.', 'Try adding `border-radius: 8px;` above this brace to soften the banner corners.'],
          ['Target the `.badge` pill that calls out the new drink.', 'Selector', '.badge', 'A small accent element can carry a bolder color than the wide background behind it.', 'Rename `.badge` to `.pill` here and in HTML—any clear semantic name works.'],
          ['Give the badge a vivid brand violet using a 6-digit hex code.', 'background', '#7c5cff', 'Hex codes are handy when copying an exact brand swatch from a design system.', 'Replace `#7c5cff` with `#0d9488` for a bright matcha-teal badge.'],
          ['Set the badge letters to pure white `#ffffff`.', 'color', '#ffffff', 'White letters pop cleanly against vivid violet and keep the tiny `NEW` tag easy to scan.', 'Try `#fff`—CSS lets you shorten paired hex digits like `#ffffff` to three characters.'],
          ['Close the `.badge` rule.', 'End rule', '.badge styled', 'Both the subtle card surface and its bold accent badge now have clear foreground/background pairs.', 'Add `padding: 2px 6px;` inside `.badge` to cushion the `NEW` letters.'],
          ['Close the `<style>` block.', 'End block', 'Palette ready', 'The browser now paints the café sign using our hex and HSL palette.', 'Notice neither rule needed a color name like `purple`, giving you much finer control.'],
          ['Open the `.sign` wrapper for the seasonal latte notice.', 'Container', '.sign', 'Wrapping the badge and text inside one `<div>` gives them a shared lavender backdrop.', 'Change `<div>` to `<p>` if the notice stands as its own sentence.'],
          ['Place the highlighted `NEW` badge right inline beside the drink name.', 'Badge', 'NEW', '`<strong>` marks importance and flows inside the line so the badge sits cleanly beside `Matcha Oat Latte`.', 'Change `NEW` to `ICED` to reuse the same high-contrast badge for temperature tags.'],
          ['Close the `.sign` container to finish the styled drink label.', 'Preview', 'Deep plum Matcha Oat Latte label on soft lavender with a bright violet NEW badge', 'The finished label shows how hue harmony and lightness contrast work together on a real UI snippet.', 'Duplicate the entire `<div class="sign">...</div>` block for a second seasonal drink.'],
        ],
      },
      {
        title: 'Shape readable typography',
        idea: 'The same café note feels rushed or calm depending on its type. Font, weight, line height and letter spacing set the voice.',
        labels: ['Choose font', 'Space lines', 'Crisp menu'],
        board: ['page serif', 'machine type', 'screen Roast'],
        steps: [
          'Style the small `DAILY ROAST` kicker with bold `font-weight: 700` and airy `letter-spacing` so uppercase letters breathe.',
          'Give the tasting note a warm `Georgia, serif` `font-family` fallback stack and a comfortable `18px` `font-size`.',
          'Set a unitless `line-height: 1.6` so wrapped lines have generous vertical rhythm instead of colliding.',
        ],
        code: `<style>
  .kicker {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.14em;
  }
  .story {
    font-family: Georgia, serif;
    font-size: 18px;
    line-height: 1.6;
  }
</style>
<p class="kicker">DAILY ROAST</p>
<p class="story">Slow-steeped beans with honey and toasted almond notes.</p>`,
        output: 'Bold tracked DAILY ROAST label above an airy serif tasting note',
        task: 'Change `.story` to `font-family: system-ui, sans-serif;` and compare the crisp modern tone with `Georgia, serif`. Then test `letter-spacing: 0` on `.kicker` to feel why uppercase labels want extra tracking.',
        question: 'Why is `line-height: 1.6` (unitless) usually preferred over `line-height: 24px`?',
        choices: [
          'Unitless `line-height` scales proportionally if the `font-size` changes or is inherited by larger text.',
          'Browsers refuse to apply `line-height` values written in `px`.',
          'Unitless numbers automatically bold the first line of every paragraph.',
        ],
        answer: 0,
        why: 'A unitless `1.6` multiplies each element’s own font size (`18px × 1.6 = 28.8px`). A fixed `24px` line height would crush a `32px` heading inside the same container.',
        reading: [
          'Why does `font-family` list more than one font name?',
          'Every computer and phone ships with a slightly different shelf of installed fonts. A font stack like `Georgia, serif` is a polite backup plan: the browser uses Georgia if the device has it, and otherwise picks the system’s default `serif` typeface so the warm editorial feel survives. Always end a stack with a generic family—`serif`, `sans-serif`, or `monospace`—as your safety net.',
          'Be careful with `letter-spacing` on normal lowercase paragraphs: wide tracking makes sentences harder to scan. Save wide positive tracking (like `0.12em`–`0.16em`) for short uppercase kickers, badges and menu categories.',
          'What happens if a font name contains a space, like Playfair Display?',
          'Wrap multi-word font names in quotes—`font-family: "Playfair Display", Georgia, serif;`—so CSS treats the words as one font name instead of two.',
        ],
        experiment: [
          'line-height: 1.6;',
          'line-height: 1;',
          'Tightening `line-height` to `1` pulls wrapped lines right against each other, making multi-line tasting notes feel crowded.',
          'Bold tracked DAILY ROAST label above a tightly stacked serif tasting note',
        ],
        notes: [
          ['Open the `<style>` block for our roast tasting card.', 'Block', 'Type rules', 'Typography alone creates hierarchy even before adding borders, colors or icons.', 'Notice how only two classes give this café blurb an unmistakable editorial rhythm.'],
          ['Select the `.kicker` eyebrow label above the tasting note.', 'Selector', '.kicker', 'A small uppercase kicker introduces the section without competing with the main copy.', 'Add `color: #5b3cd6;` inside `.kicker` to accent the label in café violet.'],
          ['Set the kicker to a compact `12px` size.', 'font-size', '12px', 'Making the eyebrow clearly smaller than the `18px` note creates instant contrast in scale.', 'Bump `12px` to `14px` if you want the category label slightly louder.'],
          ['Make the small kicker bold with `font-weight: 700`.', 'font-weight', '700 (bold)', 'Bold stroke weight helps tiny `12px` letters stay crisp and easy to spot at a glance.', 'Try `400` (regular) to see how thin and quiet small uppercase letters become without weight.'],
          ['Add `0.14em` of horizontal space between each letter.', 'letter-spacing', '0.14em', 'Uppercase letters have boxy edges that crowd together; gentle tracking opens them up like a printed menu.', 'Change `0.14em` to `0` and watch `DAILY ROAST` tighten noticeably.'],
          ['Close the `.kicker` rule.', 'End rule', '.kicker styled', 'Now the eyebrow label has its own compact, structured voice.', 'Add `text-transform: uppercase;` above this brace so lowercase HTML text still renders in caps.'],
          ['Select the `.story` paragraph holding the tasting note.', 'Selector', '.story', 'Separating `.story` from `.kicker` lets body copy stay calm and inviting while the label stays crisp.', 'Any tasting note on the menu can reuse `.story` for consistent reading comfort.'],
          ['Choose `Georgia` with a `serif` fallback for the tasting note.', 'font-family', 'Georgia, serif', 'Serifs lend a warm, bookish bakery feel, and the `serif` fallback guarantees every device stays on-theme.', 'Swap `Georgia, serif` for `monospace` to give the note a printed receipt-printer vibe.'],
          ['Size the tasting note at a comfortable `18px`.', 'font-size', '18px', 'Slightly larger body text makes short featured descriptions feel generous and effortless to read.', 'Change `18px` to `22px` and notice how `line-height: 1.6` scales smoothly along with it.'],
          ['Give wrapped lines `1.6` times the font size in vertical height.', 'line-height', '1.6', 'Generous line height lets the reader’s eye jump cleanly from the end of one line to the start of the next.', 'Try `2.2` to see when lines drift so far apart that a paragraph starts feeling disconnected.'],
          ['Close the `.story` rule.', 'End rule', '.story styled', 'Every typographic lever—family, size, weight, tracking and leading—is now working together.', 'Add `max-width: 34ch;` inside `.story` to keep lines at an easy-to-scan reading measure.'],
          ['Close the `<style>` block.', 'End block', 'Styles ready', 'With both text styles defined, the browser formats the two paragraphs below.', 'Clean typography turns plain `<p>` tags into a polished café tasting card.'],
          ['Render the `DAILY ROAST` category kicker.', 'Kicker', 'DAILY ROAST', 'Because `.kicker` is small, bold and spaced out, it frames the story without stealing attention.', 'Change the text to `SINGLE ORIGIN` and see how the wide tracking suits short labels.'],
          ['Render the tasting note paragraph in airy Georgia serif.', 'Preview', 'Bold tracked DAILY ROAST label above an airy serif tasting note', 'The contrast between crisp tracked label and warm serif note guides the reader naturally.', 'Add a second sentence to `.story` so it wraps across multiple lines and shows off `line-height: 1.6`.'],
        ],
      },
      {
        title: 'Size with rem, em and percentages',
        idea: 'Fixed pixels can clip on phones or ignore zoom settings. Relative units like rem, em and percentages adapt to every screen.',
        labels: ['Root rem', 'Fluid %', 'Capped width'],
        board: ['math 1.5rem', 'window rem em %', 'box 24rem'],
        steps: [
          'Give `.menu` a fluid `width: 90%` so it breathes on small screens, paired with `max-width: 24rem` so it never stretches too wide.',
          'Set `.title` to `font-size: 1.5rem`, which multiplies the page’s root text size (usually `16px`, giving `24px`) and respects user zoom.',
          'Indent the title with `padding-left: 0.5em`, which scales with the heading’s own font size rather than the root.',
        ],
        code: `<style>
  .menu {
    width: 90%;
    max-width: 24rem;
    background: #f5efe6;
  }
  .title {
    font-size: 1.5rem;
    padding-left: 0.5em;
  }
</style>
<section class="menu">
  <h2 class="title">Afternoon Tea</h2>
</section>`,
        output: 'Warm cream Afternoon Tea panel sized to 90% width up to a 24rem cap',
        task: 'Grow `.title` to `font-size: 2.2rem` and watch its `0.5em` left padding grow right alongside the letters. Then change `max-width` to `14rem` to see the panel cap tightly.',
        question: 'What is the key difference between `1.5rem` and `1.5em`?',
        choices: [
          '`rem` measures from the root `<html>` font size, whereas `em` measures from the current element’s font size.',
          '`rem` only works for widths, whereas `em` only works for colors.',
          '`em` ignores browser text-size settings, whereas `rem` always equals `10px`.',
        ],
        answer: 0,
        why: '`rem` stands for root `em`—it stays steady across the whole page. Plain `em` scales with the element’s local font size, which is ideal for spacing tied directly to a heading or button.',
        reading: [
          'How do `%`, `rem`, and `em` work as a team?',
          'Each relative unit answers a different question. Percentages (`90%`) ask: “How much of my parent container should I fill?” Pairing `width: 90%` with `max-width: 24rem` gives you a box that shrinks gracefully on narrow phones yet stops growing at a tidy cap on wide monitors. `rem` asks: “How big is the reader’s root font size?” so headings and cards scale when someone bumps up browser text size. Finally, `em` asks: “How big is my own text?” so padding on a heading or button grows automatically if that component gets bigger.',
          'Nesting `em` for `font-size` inside nested lists or cards compounds like interest: `1.2em` inside `1.2em` becomes `1.44×` larger than expected. Use `rem` for `font-size` so sizes stay predictable, and save `em` for local padding or spacing.',
          'If a visitor sets their browser’s default font size to `20px`, how big is `1.5rem`?',
          '`30px` (`1.5 × 20px`)! Because `rem` listens to the root font size, your café menu scales politely for readers who prefer larger type.',
        ],
        experiment: [
          'font-size: 1.5rem;',
          'font-size: 2.2rem;',
          'Because `padding-left: 0.5em` scales with the heading’s own font size, growing the title to `2.2rem` widens its left indent at the same time.',
          'Larger Afternoon Tea heading with a noticeably deeper left indent inside the cream panel',
        ],
        notes: [
          ['Open the `<style>` block demonstrating `%`, `rem` and `em` together.', 'Block', 'Relative units', 'Choosing the right unit lets one small stylesheet fit phones, tablets and desktops without extra hacks.', 'Notice there is not a single rigid `px` measurement anywhere in this snippet.'],
          ['Select the `.menu` section panel.', 'Selector', '.menu', 'Sizing the outer container fluidly keeps everything inside it comfortable across viewports.', 'Add `padding: 1rem;` inside `.menu` so the inner cushion scales with root text size too.'],
          ['Let the panel span `90%` of its parent’s available width.', 'width', '90%', 'Using a percentage leaves a gentle `10%` breathing margin on narrow screens instead of touching the wall.', 'Change `90%` to `50%` to shrink the panel to half the preview’s width.'],
          ['Cap the panel’s growth at `24rem` (around `384px` at default zoom).', 'max-width', '24rem', '`width: 90%` plus `max-width` is one of CSS’s most useful combos: fluid when tight, tidy when wide.', 'Change `24rem` to `12rem` to see the cap stop the cream box much earlier.'],
          ['Fill the panel with a warm cream background so its width is clearly visible.', 'background', '#f5efe6', 'Painting the panel makes the `90%` width and `24rem` cap immediately obvious in the preview.', 'Try adding `border-radius: 0.75rem;` to round the corners in root-relative units.'],
          ['Close the `.menu` rule.', 'End rule', '.menu sized', 'The container now adapts cleanly without fixed pixel breakpoints.', 'Add `margin: 0 auto;` inside `.menu` to center the capped panel horizontally.'],
          ['Select the `.title` heading inside the menu panel.', 'Selector', '.title', 'Inside the fluid container, the heading showcases `rem` and `em` working side by side.', 'Try adding a `<p>` under `.title` with `font-size: 1rem;` to compare root size against `1.5rem`.'],
          ['Size the heading at `1.5rem` (1.5 times the root font size).', 'font-size', '1.5rem', 'Using `rem` guarantees a predictable `24px` at standard zoom while respecting reader accessibility settings.', 'Change `1.5rem` to `1rem` so the title matches normal body size and watch the `em` indent shrink too.'],
          ['Indent the heading’s left edge by `0.5em` (half of the heading’s own text size).', 'padding-left', '0.5em', 'Because `em` tracks this element’s `font-size`, the indent stays in visual proportion whenever the title scales.', 'Swap `0.5em` for `2em` to push `Afternoon Tea` deeply across the panel.'],
          ['Close the `.title` rule.', 'End rule', '.title sized', 'Both container and typography now scale gracefully with user preferences and screen width.', 'Add `color: #4a3728;` above this brace for warm roasted-tea lettering.'],
          ['Close the `<style>` block.', 'End block', 'Styles ready', 'Now the browser calculates each relative unit against the root size and viewport width.', 'Resize the browser window and watch `90%` respond up to the `24rem` ceiling.'],
          ['Open the `<section class="menu">` container.', 'Section', '.menu', '`<section>` groups the afternoon tea block semantically while `.menu` applies our fluid cap.', 'Adding more items inside `<section>` keeps them all aligned inside the same `24rem` limit.'],
          ['Render the `Afternoon Tea` heading styled with `rem` and `em`.', 'Heading', 'Afternoon Tea', 'The title shows both root-based font sizing and font-relative left padding on one element.', 'Add `<p>Scones, jam and Earl Grey.</p>` below this line inside the section.'],
          ['Close the `<section>` panel.', 'Preview', 'Warm cream Afternoon Tea panel sized to 90% width up to a 24rem cap', 'Combining `%`, `max-width`, `rem` and `em` builds layouts that feel natural on every device.', 'Wrap the preview text longer to see how `max-width: 24rem` keeps line lengths comfortable.'],
        ],
      },
    ],
  },
  {
    title: 'The box model',
    description: 'See every element as a layered parcel. Balance inner cushion, crisp borders, outer space and display modes.',
    lessons: [
      {
        title: 'Content, padding, border and margin',
        idea: 'Every element sits inside a four-layer parcel. Padding cushions the words, border frames them and margin pushes neighbors away.',
        labels: ['Inner pad', 'Draw frame', 'Outer gap'],
        board: ['nested Order', 'box 14px', 'screen Tickets'],
        steps: [
          'Add `padding` to create inner cushion between the order text and the edge of its lavender box.',
          'Wrap the padded box in a `border` and soften its corners with `border-radius`.',
          'Add `margin` outside the border so the two café tickets keep clear breathing room between them.',
        ],
        code: `<style>
  .ticket {
    padding: 14px 18px;
    border: 2px solid #5b3cd6;
    border-radius: 12px;
    margin: 12px 0;
    background: #f8f5ff;
  }
</style>
<div class="ticket">Order #14: Two Oat Lattes</div>
<div class="ticket">Order #15: Warm Brioche</div>`,
        output: 'Two rounded lavender café order tickets with violet borders and space between them',
        task: 'Change `margin: 12px 0;` to `margin: 24px 0;` to widen the gap between tickets, then set `border-radius: 999px;` to turn both tickets into smooth pills.',
        question: 'Which box-model layer adds space *inside* an element’s border so its background color expands around the text?',
        choices: [
          '`margin`, which sits outside the border.',
          '`padding`, which sits between the content and the border.',
          '`border-radius`, which rounds the corners.',
        ],
        answer: 1,
        why: '`padding` lives inside the border and shows the element’s background. `margin` lives outside the border and is always transparent space separating neighboring boxes.',
        reading: [
          'How do the four layers of the CSS box model stack up?',
          'Picture mailing a framed café postcard. At the center is the **content** (your text or image). Wrapped snugly around it is **padding**—the cream mat inside the frame, colored by the element’s `background`. Next comes the **border**, the visible frame line itself. Outside the frame sits **margin**, the empty table space pushing other postcards away. Shorthand values like `14px 18px` set top/bottom first (`14px`) and left/right second (`18px`).',
          'Vertical margins between two stacked blocks *collapse*: when Order #14 has `12px` bottom margin and Order #15 has `12px` top margin, CSS keeps the larger one (`12px`) rather than doubling them to `24px`. Padding never collapses.',
          'What does a four-value shorthand like `padding: 8px 16px 12px 20px;` mean?',
          'CSS reads four-side shorthands clockwise like a café wall clock starting at noon: **top** (`8px`), **right** (`16px`), **bottom** (`12px`), **left** (`20px`).',
        ],
        experiment: [
          'padding: 14px 18px;',
          'padding: 0;',
          'Setting `padding` to `0` pulls the border straight against the letters while keeping the `12px` outer margin between the two tickets.',
          'Two tight violet-bordered order tickets with text pressed right against their edges',
        ],
        notes: [
          ['Open the `<style>` block for the café order-ticket rail.', 'Block', 'Box model', 'Seeing padding, border and margin on one card makes the four box layers click immediately.', 'Try inspecting any card on your favorite website—every single one uses these same four layers.'],
          ['Select every `.ticket` box.', 'Selector', '.ticket', 'Applying the box properties to one class keeps both order tickets uniform.', 'Add a third `.ticket` div below to watch the margin rhythm repeat cleanly.'],
          ['Add `14px` top/bottom and `18px` left/right inner cushion around the text.', 'padding', '14px 18px', 'Giving slightly more horizontal padding than vertical padding makes rectangular cards feel balanced.', 'Change `14px 18px` to `24px` to cushion all four sides equally.'],
          ['Draw a crisp `2px` solid violet frame around the padded box.', 'border', '2px solid #5b3cd6', 'The `border` shorthand sets thickness, line style and color in one clean declaration.', 'Swap `solid` for `dashed` to give the order slips a torn paper-ticket edge.'],
          ['Round all four corners of the border with a `12px` curve.', 'border-radius', '12px', 'Softened corners make cards feel tactile and friendly without changing how much space they occupy.', 'Set `border-radius: 0;` for sharp index-card corners.'],
          ['Push neighboring boxes `12px` away vertically while keeping `0` side margin.', 'margin', '12px 0', 'Outer margin separates Order #14 from Order #15 without letting the lavender background bleed into the gap.', 'Change `12px 0` to `0` and watch the two violet borders press directly against each other.'],
          ['Fill the content and padding area with soft lavender.', 'background', '#f8f5ff', 'Notice the background fills inside the border (content + padding) and stops before the transparent margin.', 'Change `#f8f5ff` to `#fff7ed` for warm peach bakery tickets.'],
          ['Close the `.ticket` rule.', 'End rule', '.ticket boxed', 'All four box-model layers—content, padding, border and margin—are now visible on screen.', 'Add `color: #2e1065;` above this brace for deep plum order ink.'],
          ['Close the `<style>` block.', 'End block', 'Styles ready', 'Now the browser wraps each order `<div>` in its styled four-layer parcel.', 'Both `<div>` tickets below are block boxes, so they stack neatly one above the other.'],
          ['Render the first café order ticket.', 'Ticket 1', 'Order #14: Two Oat Lattes', 'The text is the innermost content layer that padding, border and margin wrap around.', 'Make the text longer and watch the box grow taller while keeping its exact padding and border.'],
          ['Render the second order ticket separated by `12px` of vertical margin.', 'Preview', 'Two rounded lavender café order tickets with violet borders and space between them', 'Putting two identical tickets together makes the outer `margin` gap crystal clear beside the inner `padding`.', 'Add `<div class="ticket">Order #16: Espresso</div>` to extend the order queue.'],
        ],
      },
      {
        title: 'Keep widths predictable with border-box',
        idea: 'By default, padding and borders expand a box past the width you asked for. Switching to border-box keeps the total outer size exact.',
        labels: ['Default adds', 'Border-box', 'Exact 220px'],
        board: ['box 260px', 'machine box', 'box 220px'],
        steps: [
          'Both trays ask for `width: 220px`, `padding: 16px` and a `4px` border.',
          'Under CSS’s default `content-box`, padding (`32px`) and borders (`8px`) are added outside `220px`, swelling the top tray to `260px`.',
          'Adding `box-sizing: border-box` on `.exact` folds padding and border inside the `220px` budget so the bottom tray stays exact.',
        ],
        code: `<style>
  .tray {
    width: 220px;
    padding: 16px;
    border: 4px solid #8c5a3c;
    background: #faeedc;
  }
  .exact {
    box-sizing: border-box;
    border-color: #5b3cd6;
  }
</style>
<div class="tray">Default: 260px wide</div>
<div class="tray exact">Border-box: 220px wide</div>`,
        output: 'Two café trays where the default brown tray stretches 40px wider than the 220px violet border-box tray',
        task: 'Increase `padding: 16px;` to `padding: 32px;` and watch! The top brown tray balloons even wider, while the violet `border-box` tray holds firm at `220px`.',
        question: 'A box has `width: 200px`, `padding: 15px`, `border: 5px solid`, and `box-sizing: border-box`. What is its total rendered width?',
        choices: [
          '`240px`, because padding and border are added to both sides.',
          '`220px`, because only the border is included inside `200px`.',
          '`200px`, because `border-box` includes content, padding and border within `width`.',
        ],
        answer: 2,
        why: 'With `box-sizing: border-box`, the stated `width` is the outer border-to-border width. The browser shrinks the inner content space to `160px` so the whole box stays `200px`.',
        reading: [
          'Why does nearly every modern CSS file start with `box-sizing: border-box`?',
          'Imagine cutting two pastry trays to fit side by side on a `440px` counter. You give each one `width: 220px`. If CSS uses its historical default (`content-box`), adding `16px` padding and a `4px` border silently turns each tray into `260px`, making `520px` total—and the second tray falls onto the next line! Switching to `border-box` matches human intuition: when you ask for a `220px` box, the finished box measures `220px` from outer border to outer border.',
          'Margin is *never* included inside `box-sizing: border-box`—it always lives outside the border. Remember that when calculating gaps alongside fixed widths, or use Flexbox `gap` instead.',
          'How do developers enable `border-box` across an entire website in one rule?',
          'They place `*, *::before, *::after { box-sizing: border-box; }` at the top of their stylesheet so every element and pseudo-element uses predictable sizing.',
        ],
        experiment: [
          'box-sizing: border-box;',
          'box-sizing: content-box;',
          'Switching `.exact` back to `content-box` adds its padding and border outside `220px`, so both trays swell to the same `260px` width.',
          'Two café trays matching at 260px wide because both add padding and border outside 220px',
        ],
        notes: [
          ['Open the `<style>` block comparing default `content-box` with `border-box`.', 'Block', 'Box sizing', 'Stacking two `220px` boxes directly over each other turns an invisible math difference into a clear visual comparison.', 'Keep your eyes on the right edge of both trays when you edit `padding` or `border`.'],
          ['Select `.tray`, shared by both café trays.', 'Selector', '.tray', 'Giving both boxes identical width, padding and border isolates `box-sizing` as the only difference.', 'Add `margin-bottom: 10px;` inside `.tray` if you want a little gap between the two trays.'],
          ['Ask for a `220px` width on every `.tray`.', 'width', '220px', 'Without `border-box`, `220px` sizes only the inner content area rather than the finished tray.', 'Change `220px` to `180px` and watch both trays shrink while keeping their `40px` overhang difference.'],
          ['Add `16px` of padding on all four sides (`32px` horizontally).', 'padding', '16px', 'In `content-box`, those `32px` get tacked onto the outside of `220px`; in `border-box`, they come out of the inside.', 'Double this to `32px`—the top tray grows `32px` wider while the bottom tray stays locked at `220px`.'],
          ['Add a `4px` solid mocha border (`8px` horizontally).', 'border', '4px solid #8c5a3c', 'Together with `32px` of padding, this `8px` of border explains the exact `40px` overhang (`260px` vs `220px`).', 'Thicken `4px` to `10px` to make the border’s effect on total width even more dramatic.'],
          ['Paint a warm biscuit background inside both trays.', 'background', '#faeedc', 'A solid fill makes it easy to compare where each tray’s outer edge ends.', 'Try `#eef2ff` if you prefer a cooler slate-blue tray surface.'],
          ['Close the `.tray` rule.', 'End rule', '.tray styled', 'By itself, `.tray` uses the browser’s default `box-sizing: content-box`.', 'Move `box-sizing: border-box;` into `.tray` and watch the top tray snap back to `220px`!'],
          ['Select `.exact`, which modifies only the second tray.', 'Selector', '.exact', 'Combining `class="tray exact"` layers the border-box fix onto the same base styles.', 'Modifier classes let you test or toggle one layout behavior without duplicating CSS.'],
          ['Switch the second tray to `border-box` sizing.', 'box-sizing', 'border-box', 'Now `220px` is the grand total including content (`180px`), padding (`32px`) and border (`8px`).', 'Delete this line and both trays immediately become the same `260px` width.'],
          ['Color the second tray’s border violet so it stands apart from the brown default tray.', 'border-color', '#5b3cd6', '`border-color` updates just the border’s color while keeping `4px solid` from `.tray`.', 'Change `#5b3cd6` to `#0f766e` for a teal comparison tray.'],
          ['Close the `.exact` rule.', 'End rule', '.exact styled', 'Now the two rules differ only in `box-sizing` and border color.', 'Try adding `font-weight: 700;` here to emphasize the predictable tray.'],
          ['Close the `<style>` block.', 'End block', 'Styles ready', 'The browser now measures and draws both `220px` trays right above one another.', 'Watch how clearly the brown tray juts out to the right of the violet tray.'],
          ['Render the first tray using default `content-box` (`220 + 32 + 8 = 260px`).', 'Default box', '260px total', 'Even though CSS says `width: 220px`, the actual outer box takes up `260px` of space.', 'Add `exact` to this `class` attribute and watch it snap cleanly into line with the tray below.'],
          ['Render the second tray with both `.tray` and `.exact` (`220px` exact).', 'Preview', 'Two café trays where the default brown tray stretches 40px wider than the 220px violet border-box tray', 'Seeing `border-box` hold its exact `220px` width explains why it is the foundation of clean layouts.', 'Change `width: 220px;` to `width: 100%;`—without `border-box`, `100%` plus padding overflows its parent!'],
        ],
      },
      {
        title: 'Block, inline and inline-block boxes',
        idea: 'Some elements stack like shelves, others flow like words in a line and inline-block blends both. Display decides how boxes sit together.',
        labels: ['Stack block', 'Flow inline', 'Inline pill'],
        board: ['stack Block Line', 'array Scone Tart', 'screen Case'],
        steps: [
          'Give `.shelf` `display: block` so a `<span>` starts on its own line and stretches across the full width like a heading or `<div>`.',
          'Keep `.tag` as `display: inline` so it flows inside the sentence and hugs its letters tightly.',
          'Give `.pill` `display: inline-block` so Scone and Tart stay side by side on one line while still obeying `width` and `padding`.',
        ],
        code: `<style>
  .shelf { display: block; background: #f3eadb; padding: 6px; }
  .tag { display: inline; background: #fde68a; }
  .pill {
    display: inline-block;
    width: 88px;
    padding: 6px 10px;
    background: #5b3cd6; color: #ffffff;
  }
</style>
<span class="shelf">Bakery Case</span>
<span class="tag">Warm:</span>
<span class="pill">Scone</span>
<span class="pill">Tart</span>`,
        output: 'Full-width Bakery Case bar above an inline Warm: highlight beside two equal-width violet pastry pills',
        task: 'Try adding `width: 140px;` inside `.tag`—nothing happens because `inline` ignores `width`! Then switch `.pill` to `display: block;` to watch Scone and Tart stack onto separate lines.',
        question: 'Which `display` mode lets two buttons sit side by side on the same line while still respecting `width` and vertical `padding`?',
        choices: [
          '`display: block`',
          '`display: inline`',
          '`display: inline-block`',
        ],
        answer: 2,
        why: '`block` forces each item onto its own line, and `inline` ignores `width` and height. `inline-block` flows in a line yet acts like a real sized box.',
        reading: [
          'How do block, inline and inline-block behave in normal flow?',
          'Every HTML element comes with a default `display` mode—`<div>`, `<p>` and `<h1>` start as `block`, while `<span>`, `<a>` and `<strong>` start as `inline`. Block boxes claim a full horizontal shelf and stack top to bottom. Inline boxes behave like ink words inside a paragraph: they sit side by side, ignore `width` and `height`, and do not push neighboring lines away with vertical margins. `display: inline-block` gives you the best of both worlds—ideal for badges, pills and buttons.',
          'Because `inline-block` elements sit inside text flow, spaces or line breaks between `</span>` and `<span>` in your HTML show up as a small visible space between pills. When you want exact, space-free spacing between items, Flexbox with `gap` is even cleaner.',
          'What happens when you give an element `display: none`?',
          'The browser removes its box from the layout completely—it disappears from the screen and leaves zero empty gap behind (unlike `opacity: 0`, which makes a box invisible while keeping its space).',
        ],
        experiment: [
          'display: inline-block;',
          'display: inline;',
          'Changing `.pill` to `inline` tells the browser to ignore `width: 88px`, so Scone and Tart shrink tightly around their letters.',
          'Full-width Bakery Case bar above Warm: beside two snug violet Scone and Tart labels',
        ],
        notes: [
          ['Open the `<style>` block comparing `block`, `inline` and `inline-block` on four `<span>` tags.', 'Block', 'Display modes', 'Using `<span>` for all four elements proves that CSS `display`—not just the HTML tag—controls layout behavior.', 'Remember: pick HTML tags for meaning, and use CSS `display` when you want a different box mode.'],
          ['Turn `.shelf` into a full-width `block` bar with warm cream background and `6px` padding.', 'display', 'block', 'Even though `<span>` starts `inline`, `display: block` forces it onto its own full-width shelf.', 'Change `block` to `inline` and watch `Bakery Case` shrink and pull `Warm:` onto the same line.'],
          ['Keep `.tag` in `inline` mode with a warm honey highlight.', 'display', 'inline', 'Inline boxes wrap tightly around their text and sit right beside whatever follows on the same line.', 'Add `width: 150px;` inside `.tag` to confirm that `inline` ignores explicit widths.'],
          ['Select `.pill` for the two pastry labels.', 'Selector', '.pill', 'Pastry pills need to sit side by side yet share one neat, uniform width.', 'Add `border-radius: 999px;` inside `.pill` to round the boxes into smooth café tags.'],
          ['Set `.pill` to `inline-block` so it flows horizontally while honoring box sizing.', 'display', 'inline-block', '`inline-block` lets Scone and Tart stay beside `Warm:` without giving up width or vertical padding.', 'Change `inline-block` to `block` to see both violet pills stack vertically like shelves.'],
          ['Give every pill an exact `88px` width.', 'width', '88px', 'Even though `Scone` has five letters and `Tart` has four, `inline-block` lets both pills match at `88px`.', 'Add `text-align: center;` below this line to center each pastry name inside its `88px` pill.'],
          ['Add `6px` vertical and `10px` horizontal padding inside each pill.', 'padding', '6px 10px', 'In `inline-block`, vertical padding cleanly grows the box and pushes neighboring lines out of the way.', 'Increase `6px` to `12px` for taller, chunkier pastry buttons.'],
          ['Fill each pastry pill with vibrant café violet and crisp white text.', 'colors', '#5b3cd6 / #ffffff', 'A vivid background paired with high-contrast white letters makes the `88px` box boundary immediately clear beside `Warm:`.', 'Change `#5b3cd6` to `#0f766e` for herbal-tea green pills.'],
          ['Close the `.pill` rule.', 'End rule', '.pill styled', 'All three classic `display` modes are now ready to compare side by side.', 'Add `margin-top: 8px;` inside `.pill` to add space below the `Bakery Case` bar.'],
          ['Close the `<style>` block.', 'End block', 'Styles ready', 'Now the browser lays out four `<span>` tags using three distinct box modes.', 'Pay attention to how the first `<span>` starts a new line while the next three share one row.'],
          ['Render `Bakery Case` as a full-width `block` shelf.', 'Block', 'Bakery Case', 'Because `.shelf` is `block`, nothing else can sit to its right; the next item drops to a new line.', 'Add `margin-bottom: 8px;` to `.shelf` to add clean space between the bar and the pills.'],
          ['Render `Warm:` as an `inline` highlight at the start of the second line.', 'Inline', 'Warm:', 'Inline styling highlights a word in place without breaking the flow of the line.', 'Add `padding: 2px 4px;` to `.tag` to give the yellow highlight a slight horizontal margin.'],
          ['Render the first `inline-block` pastry pill for `Scone`.', 'Inline-block 1', 'Scone (88px)', 'It stays right next to `Warm:` yet behaves like a full `88px` box.', 'Change `Scone` to `Croissant` to see what happens when text approaches the `88px` width.'],
          ['Render the second `inline-block` pastry pill for `Tart`.', 'Preview', 'Full-width Bakery Case bar above an inline Warm: highlight beside two equal-width violet pastry pills', 'Both pills line up smoothly at matching `88px` widths on the same row as `Warm:`.', 'Add `<span class="pill">Muffin</span>` right after this line to add a third pill to the row.'],
        ],
      },
    ],
  },
  {
    title: 'Flexbox layouts',
    description: 'Arrange café toolbars, menu headers and responsive pastry rows with CSS Flexbox.',
    lessons: [
      {
        title: 'Line items up in a flex row',
        idea: 'HTML boxes stack top to bottom by default, yet café bars often need neat rows. Flexbox lines child items up with crisp gaps.',
        labels: ['Flex parent', 'Pick axis', 'Add gap'],
        board: ['box flex', 'array Brew Bun Tea', 'screen Row'],
        steps: [
          'Put `display: flex` on the parent `.tray` container so its direct children become flexible items.',
          'Set `flex-direction: row` to point the main axis horizontally (or `column` when you want a vertical stack).',
          'Add `gap: 10px` to insert clean, even gutters strictly between items—with zero awkward outer margin on the edges.',
        ],
        code: `<style>
  .tray {
    display: flex;
    flex-direction: row;
    gap: 10px;
  }
  .item { padding: 8px 12px; background: #f5ecdc; }
</style>
<div class="tray">
  <div class="item">Espresso</div>
  <div class="item">Croissant</div>
  <div class="item">Matcha</div>
</div>`,
        output: 'Three warm cream café chips (Espresso, Croissant, Matcha) lined up in a horizontal row with 10px gaps',
        task: 'Flip `flex-direction: row;` to `flex-direction: column;` to stack the tray vertically, then try `flex-direction: row-reverse;` to reverse the order visually without editing the HTML.',
        question: 'Where do you write `display: flex` and `gap: 10px` to line up three `.item` boxes in a row?',
        choices: [
          'On the parent container (`.tray`) that holds the items.',
          'On each individual `.item` box inside the container.',
          'On the `<style>` tag itself.',
        ],
        answer: 0,
        why: 'Flexbox works from the parent down. Turning `.tray` into a flex container arranges all of its direct children along the chosen axis with clean `gap` gutters.',
        reading: [
          'What changes the moment a container gets `display: flex`?',
          'Think of a flex container as a serving tray with built-in rails. Before `display: flex`, three `<div>` items are normal block boxes that stack top to bottom. The instant you add `display: flex`, the tray arranges its direct children along one **main axis**—horizontal (`row`) by default, or vertical (`column`) when you switch `flex-direction`. Adding `gap` spaces only the joints between items, replacing clunky margin hacks.',
          'Only *direct children* of a flex container become flex items. If you wrap two buttons inside an extra `<div>`, Flexbox treats that inner `<div>` as one single child rather than arranging the buttons inside it.',
          'Do you have to write `flex-direction: row;` every time you want a horizontal row?',
          'No—`row` is the default direction for `display: flex`. Writing it explicitly is great while learning, or when switching back from `column` on wider screens.',
        ],
        experiment: [
          'flex-direction: row;',
          'flex-direction: column;',
          'Switching `flex-direction` to `column` turns the main axis vertical, stacking the three chips one under another while keeping the `10px` gap.',
          'Three warm cream café chips stacked vertically in a column with 10px gaps',
        ],
        notes: [
          ['Open the `<style>` block for a horizontal café item tray.', 'Block', 'Flexbox row', 'Just three properties on the parent turn stacked `<div>` elements into a crisp horizontal strip.', 'Notice we did not need any floats or `inline-block` tricks.'],
          ['Select the parent `.tray` container.', 'Flex parent', '.tray', 'In Flexbox, layout rules start on the parent container and automatically organize its direct children.', 'Add `background: #ede9fe; padding: 10px;` inside `.tray` to see the container frame around the chips.'],
          ['Turn `.tray` into a Flexbox layout container.', 'display', 'flex', 'Immediately, the three block `<div class="item">` boxes stop stacking and slide onto one row.', 'Delete `display: flex;` and watch all three café items collapse back into full-width vertical bars.'],
          ['Set the main axis to run horizontally from left to right.', 'flex-direction', 'row', '`row` lays items left-to-right; changing this single line flips the entire tray between row and column.', 'Try `row-reverse` to line Matcha up first on the right without reordering the HTML.'],
          ['Place `10px` of clean space between every neighboring chip.', 'gap', '10px', 'Unlike margins, `gap` only adds space *between* items—never leaving an unwanted extra gap after the last item.', 'Change `10px` to `24px` to spread the café chips wider across the tray.'],
          ['Close the `.tray` flex container rule.', 'End rule', '.tray flex', 'The parent rail is complete; every child added to `.tray` will snap cleanly into the row.', 'Even a fourth `<div class="item">` will automatically join the row with a `10px` gap.'],
          ['Style each `.item` chip with comfortable padding and a warm cream fill.', 'Flex items', '.item', 'Each child keeps its own visual styling while `.tray` takes care of positioning and spacing.', 'Add `border-radius: 8px;` inside `.item` to soften the chip corners.'],
          ['Close the `<style>` block.', 'End block', 'Styles ready', 'Now the browser builds the tray and places its three children along the horizontal main axis.', 'Look how clean the HTML stays—just a parent and three simple children.'],
          ['Open the `.tray` flex container.', 'Container', '.tray', 'Everything directly inside this `<div>` becomes a flex item governed by `.tray`.', 'Remember that grandchildren nested deeper do not become flex items unless their own parent is flex too.'],
          ['Place `Espresso` as the first flex item in the row.', 'Item 1', 'Espresso', 'By default, a flex item shrinks neatly to fit its own content plus padding.', 'Make `Espresso` longer—like `Double Espresso`—and watch the rest of the row slide smoothly over.'],
          ['Place `Croissant` as the second flex item, separated by `10px`.', 'Item 2', 'Croissant', 'The `10px` gap between Espresso and Croissant comes straight from `.tray`, not from `.item`.', 'Add `order: -1;` on one item later to see how Flexbox can reorder items visually.'],
          ['Place `Matcha` as the third flex item at the end of the row.', 'Item 3', 'Matcha', 'No trailing margin sticks out past Matcha because `gap` only spaces gaps between siblings.', 'Add `<div class="item">Chai</div>` right below to extend the menu strip.'],
          ['Close the `.tray` flex container.', 'Preview', 'Three warm cream café chips (Espresso, Croissant, Matcha) lined up in a horizontal row with 10px gaps', 'Three lines of Flexbox on the parent replaced every manual spacing hack.', 'Switch `flex-direction` to `column` to see the exact same HTML act as a vertical sidebar menu.'],
        ],
      },
      {
        title: 'Center and space items apart',
        idea: 'A café header puts the shop name on the left and the order button on the right, both centered vertically. Two flex properties handle it.',
        labels: ['Split apart', 'Center cross', 'Neat header'],
        board: ['parallel bar', 'machine center', 'screen Header'],
        steps: [
          'Enable `display: flex` on `.topbar` so the café title and Order badge share one horizontal rail.',
          'Add `justify-content: space-between` to push the title to the far left and the Order badge to the far right.',
          'Add `align-items: center` so both items line up cleanly along the middle of the header regardless of height.',
        ],
        code: `<style>
  .topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
    background: #f6efe2;
  }
  .btn { padding: 6px 12px; background: #5b3cd6; color: #fff; }
</style>
<header class="topbar">
  <strong>Sunbeam Café</strong>
  <span class="btn">Order</span>
</header>`,
        output: 'Cream header bar with Sunbeam Café on the left and a vertically centered violet Order badge on the right',
        task: 'Try `justify-content: space-around;` and `justify-content: flex-end;` to see how leftover space moves. Then give `.topbar` `min-height: 80px;` to feel `align-items: center` holding everything dead-center vertically.',
        question: 'In a horizontal flex row (`flex-direction: row`), what does `align-items: center` control?',
        choices: [
          'It centers items horizontally from left to right.',
          'It centers items vertically along the cross axis.',
          'It splits leftover space equally between the first and last item.',
        ],
        answer: 1,
        why: '`justify-content` always works along the main axis (horizontal in a row), while `align-items` always works along the cross axis (vertical in a row).',
        reading: [
          'How can you remember `justify-content` versus `align-items`?',
          'Think of a café menu shelf running left to right (the **main axis**). `justify-content` decides how items spread *along* that shelf: packed at `flex-start`, grouped in `center`, pushed to `flex-end`, or split with `space-between`. `align-items` decides how items line up *across* the shelf (top to bottom in a row): `stretch` (the default), `flex-start`, `center`, or `flex-end`. If you switch `flex-direction` to `column`, the two axes rotate 90 degrees together!',
          'When `align-items` is left at its default (`stretch`), short badges inside a tall header can stretch awkwardly to fill the full height. Adding `align-items: center` keeps every button at its natural, tidy height.',
          'How do you center a single cup icon dead-center both horizontally and vertically inside a box?',
          'Give the parent `display: flex; justify-content: center; align-items: center;`—three lines center anything along both axes at once.',
        ],
        experiment: [
          'justify-content: space-between;',
          'justify-content: center;',
          'Switching `justify-content` to `center` pulls the brand name and Order badge together in the middle of the header bar.',
          'Cream header bar with Sunbeam Café and the violet Order badge centered side by side',
        ],
        notes: [
          ['Open the `<style>` block for a classic café navigation header.', 'Block', 'Flex alignment', 'This split-header pattern shows up on almost every website—from coffee shops to dashboards.', 'Pay attention to which property controls horizontal placement and which controls vertical alignment.'],
          ['Select the `.topbar` header container.', 'Flex parent', '.topbar', 'Placing both alignment rules on `<header>` keeps the layout independent of the items inside.', 'Try adding a third child like `<span>Menu</span>`—`space-between` will pin it straight in the center!'],
          ['Turn `.topbar` into a horizontal flex container.', 'display', 'flex', 'Flexbox puts the café name and Order button on one row and lets us distribute leftover space.', 'Without `display: flex`, both `justify-content` and `align-items` do nothing at all.'],
          ['Push the first item to the left edge and the last item to the right edge.', 'justify-content', 'space-between', 'All remaining horizontal space goes right into the middle gap between `Sunbeam Café` and `Order`.', 'Try `justify-content: space-evenly;` to put equal breathing space on the outer edges too.'],
          ['Align both items cleanly along the vertical centerline of the bar.', 'align-items', 'center', 'Because the padded violet button is taller than the plain bold title, `align-items: center` keeps their centers level.', 'Change `center` to `flex-start` to watch `Sunbeam Café` drift up toward the top edge of the button.'],
          ['Add `12px` vertical and `16px` horizontal padding inside the header bar.', 'padding', '12px 16px', 'Inner cushion frames the bar so neither the brand name nor the button scrapes the cream edge.', 'Change `12px 16px` to `20px 24px` for a taller, roomier hero navbar.'],
          ['Paint a warm cream background across the header.', 'background', '#f6efe2', 'The solid cream strip lets you see the full width across which `space-between` pushes the two items.', 'Add `border-radius: 10px;` below this line for a floating rounded toolbar.'],
          ['Close the `.topbar` rule.', 'End rule', '.topbar aligned', 'Horizontal distribution and vertical centering are now solved in just three Flexbox lines.', 'Add `gap: 12px;` inside `.topbar` as a safety cushion so the title and button never touch on tiny screens.'],
          ['Style `.btn` as a compact violet call-to-action pill.', 'Action badge', '.btn', 'Its extra padding makes it taller than the `<strong>` text, proving why `align-items: center` matters.', 'Add `border-radius: 6px;` inside `.btn` to soften its corners.'],
          ['Close the `<style>` block.', 'End block', 'Styles ready', 'Now the browser lays out the `<header>` landmark using our flex alignment rules.', 'Notice how readable the semantic `<header>` markup remains underneath.'],
          ['Open the `<header class="topbar">` landmark.', 'Header', '.topbar', 'Using `<header>` instead of a generic `<div>` tells screen readers this bar introduces the page.', 'Resize the preview narrower and watch `space-between` smoothly shrink the middle gap.'],
          ['Render the café brand name on the left end of the bar.', 'Left item', 'Sunbeam Café', 'As the first flex child, `Sunbeam Café` anchors to the start of the main axis.', 'Change `Sunbeam Café` to a longer name—the Order button stays pinned cleanly to the right.'],
          ['Render the violet `Order` badge on the right end of the bar.', 'Right item', 'Order', 'As the last flex child, `Order` hugs the far right edge while staying vertically centered.', 'Duplicate this line to see how `space-between` spreads three items evenly across the header.'],
          ['Close the `<header>` bar.', 'Preview', 'Cream header bar with Sunbeam Café on the left and a vertically centered violet Order badge on the right', 'Two alignment properties—`justify-content` and `align-items`—turn raw markup into a polished navbar.', 'Change `justify-content` to `flex-end` and add `gap: 12px;` to tuck both items neatly on the right.'],
        ],
      },
      {
        title: 'Wrap cards and share extra room',
        idea: 'When a tray holds more café cards than fit on one line, Flexbox can wrap them neatly onto new rows and divide leftover space fairly.',
        labels: ['Allow wrap', 'Share room', 'Fluid shelf'],
        board: ['groups', 'math flex:1', 'screen Shelf'],
        steps: [
          'Add `flex-wrap: wrap` on `.shelf` so cards move cleanly onto a second line instead of squishing or overflowing.',
          'Give each `.card` `flex: 1` so cards on the same row grow equally to claim any leftover horizontal space.',
          'Pair `flex: 1` with `min-width: 110px` so narrow screens trigger a graceful wrap before cards get too cramped.',
        ],
        code: `<style>
  .shelf {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .card { flex: 1; min-width: 110px; padding: 10px; background: #f6efe2; }
</style>
<div class="shelf">
  <div class="card">Latte</div>
  <div class="card">Scone</div>
  <div class="card">Chai</div>
</div>`,
        output: 'Three equal-width cream café cards (Latte, Scone, Chai) sharing the row and wrapping neatly when space runs tight',
        task: 'Raise `min-width: 110px;` to `min-width: 180px;` so `Chai` wraps onto a second row—and watch `Chai` stretch smoothly across the bottom because of `flex: 1`!',
        question: 'Why does a flex container keep squeezing cards onto a single overflowing line unless you add `flex-wrap: wrap`?',
        choices: [
          'Because `flex-wrap` defaults to `nowrap`, which forces every item onto one line.',
          'Because `gap` prevents items from moving onto a second row.',
          'Because `flex: 1` locks every card at `1px` wide.',
        ],
        answer: 0,
        why: 'Flexbox defaults to `flex-wrap: nowrap`. Adding `flex-wrap: wrap` unlocks multi-line shelves that respond naturally to different screen widths.',
        reading: [
          'What does the shorthand `flex: 1` actually tell each card?',
          'By default, flex items only take as much width as their text needs, leaving awkward empty space at the end of a shelf. Setting `flex: 1` on every `.card` tells Flexbox: “Give every card an equal 1-share of any leftover room on its row.” Combine that with `flex-wrap: wrap` and a sensible `min-width` (like `110px`), and you get a responsive café shelf with zero media queries—three equal cards on wide screens, two-over-one on medium screens, and a clean single stack on tiny phones.',
          'Notice what happens when a third card wraps onto its own row with `flex: 1`: because it is the only card on that row, it stretches to fill the full width! If you prefer rigid aligned columns on every row instead, CSS Grid is the right tool for that job.',
          'What happens if one featured card gets `flex: 2` while the other two keep `flex: 1`?',
          'The row divides extra space into `2 + 1 + 1 = 4` shares, so the featured card claims twice as much room as each neighbor.',
        ],
        experiment: [
          'flex: 1;',
          'flex: 0;',
          'Changing `flex: 1` to `flex: 0` stops the cards from growing to share leftover space, so each card shrinks to its `110px` minimum width.',
          'Three 110px cream café cards sitting to the left with empty space remaining on the right',
        ],
        notes: [
          ['Open the `<style>` block for a responsive wrapping café card shelf.', 'Block', 'Wrap + flex', 'Combining `flex-wrap: wrap` on the parent with `flex: 1` on each card builds a self-adapting layout.', 'Try resizing the preview after running to watch the cards reflow automatically.'],
          ['Select the `.shelf` flex container holding the menu cards.', 'Flex parent', '.shelf', 'Wrapping behavior belongs on the parent container so it can decide when a row is full.', 'Add a fourth card later and `.shelf` will rebalance every row automatically.'],
          ['Enable Flexbox layout on `.shelf`.', 'display', 'flex', 'Flexbox places the three drink and pastry cards side by side along a horizontal row.', 'Without `display: flex`, `flex-wrap`, `gap` and `flex: 1` have no effect.'],
          ['Allow items to flow onto extra rows when the current row runs out of space.', 'flex-wrap', 'wrap', 'By default Flexbox uses `nowrap` and squishes items together; `wrap` lets cards drop cleanly to a new line.', 'Change `wrap` to `nowrap` and raise `min-width` to `200px` to see items overflow off the right edge.'],
          ['Keep `10px` gutters both between columns and between wrapped rows.', 'gap', '10px', 'In a wrapping flex container, a single `gap` value spaces horizontal and vertical joints evenly.', 'Try `gap: 16px 8px;` to set `16px` between rows and `8px` between side-by-side cards.'],
          ['Close the `.shelf` parent rule.', 'End rule', '.shelf ready', 'Now the shelf can flex, wrap and gap any number of café cards cleanly.', 'Add `max-width: 260px;` inside `.shelf` to force a wrap right inside a wide preview!'],
          ['Give each `.card` an equal share of space (`flex: 1`), a `110px` floor, padding and cream fill.', 'Flex items', 'flex: 1', '`flex: 1` divides leftover width evenly while `min-width: 110px` tells the shelf when a card needs a new row.', 'Raise `min-width: 110px` to `180px` to watch the third card wrap and stretch across the second row.'],
          ['Close the `<style>` block.', 'End block', 'Styles ready', 'Now the browser divides the shelf among the three cards below.', 'Notice how one single class handles wide, medium and narrow widths alike.'],
          ['Open the `.shelf` wrapper.', 'Container', '.shelf', 'All direct `.card` children inside this container share the same wrapping row system.', 'Try adding a fourth `<div class="card">Brioche</div>` to make a tidy 2×2 shelf on narrow screens.'],
          ['Render the first flexible card for `Latte`.', 'Card 1', 'Latte', 'With `flex: 1`, `Latte` claims one-third of the row instead of shrinking tightly around five letters.', 'Give just this card `style="flex: 2;"` to make `Latte` twice as wide as `Scone` and `Chai`.'],
          ['Render the second flexible card for `Scone`.', 'Card 2', 'Scone', 'Every `.card` shares the same `flex: 1` weight, keeping the row visually balanced.', 'Add a price like `Scone — 3 coins` and notice how `flex: 1` keeps all cards equal width.'],
          ['Render the third flexible card for `Chai`.', 'Card 3', 'Chai', 'If the container narrows below three `110px` cards plus gaps, `Chai` wraps onto a fresh row below.', 'Change `Chai` to `Spiced Chai Latte` to test longer labels inside flexible cards.'],
          ['Close the `.shelf` container.', 'Preview', 'Three equal-width cream café cards (Latte, Scone, Chai) sharing the row and wrapping neatly when space runs tight', 'Pairing `flex-wrap: wrap` with `flex: 1` and `min-width` is one of the cleanest responsive patterns in CSS.', 'Change `flex: 1;` to `flex: 0;` to compare fixed-size cards against space-sharing cards.'],
        ],
      },
    ],
  },
]
