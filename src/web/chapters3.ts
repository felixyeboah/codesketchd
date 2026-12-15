import type {ExtraChapter} from '../more/types.ts'

export const chapters3: ExtraChapter[] = [
  {
    title: 'CSS Grid',
    description: 'Arrange café menu boards into crisp columns and rows that adapt cleanly to any counter width.',
    lessons: [
      {
        title: 'Split a layout into fr columns',
        idea: 'Your counter board needs a narrow column for drinks and a wider column for bakes. CSS Grid splits space into neat fractions.',
        labels: ['Grid on', '1fr 2fr', 'Tidy board'],
        board: ['rect', 'machine 1fr 2fr', 'screen Grid 1:2'],
        steps: [
          'Set `display: grid` on `.board` to turn its direct children into grid items lined up along invisible tracks.',
          'Write `grid-template-columns: 1fr 2fr`. The browser splits leftover width into three shares, giving one share to the left tile and two to the right.',
          'Add `gap: 12px` to open a clean gutter between the columns without needing margins on the outer edges.',
        ],
        code: `<style>
  .board {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 12px;
  }
  .tile { background: #fff4df; border: 1px solid #d9b88c; padding: 12px; border-radius: 8px; }
</style>
<div class="board">
  <div class="tile"><strong>Filter</strong><br>£3</div>
  <div class="tile"><strong>Cinnamon bun</strong><br>Warm from the oven — £4</div>
</div>`,
        output: 'Two warm cream menu tiles side by side: narrow Filter on the left and double-width Cinnamon bun on the right.',
        task: 'Change `1fr 2fr` to `1fr 1fr 1fr` and add a third `.tile` for `Oat latte — £4`. Notice how all three tiles share the row evenly.',
        question: 'In a container with `grid-template-columns: 1fr 3fr`, how much of the free width does the second column receive?',
        choices: ['One quarter', 'Three quarters', 'Half'],
        answer: 1,
        why: 'Adding the fractions gives `1 + 3 = 4` total shares. The second column claims `3` of those `4` shares, which is three quarters.',
        reading: [
          'What does `fr` measure?',
          'An `fr` unit stands for one fraction of the container’s remaining free space after fixed sizes and gaps have been accounted for. Unlike percentages, you never have to subtract the gutter width by hand. Write `1fr 2fr` with a `12px` gap and the browser sets aside the `12px` gutter first, then divides what is left into thirds. If you mix fixed and flexible tracks—such as `120px 1fr`—the sidebar stays `120px` wide while the main column fills everything else.',
          'Avoid writing `50% 50%` alongside `gap: 12px`. Two halves plus a `12px` gutter add up to more than 100% and push the right tile outside the container.',
          'What happens if you put a third `.tile` inside a two-column grid?',
          'Grid creates a second row automatically and places the third tile in the first column beneath Filter. You only declare columns unless you want explicit row heights too.',
        ],
        experiment: [
          '1fr 2fr',
          '1fr 1fr',
          'Giving both columns `1fr` splits the free space into two equal halves, so Filter and Cinnamon bun match widths.',
          'Two equal-width cream menu tiles side by side for Filter and Cinnamon bun with a 12px gap.',
        ],
        notes: [
          ['Open a `<style>` block so the café board’s grid rules live right alongside the markup.', 'Style block', 'CSS rules start', 'Putting styles in `<style>` lets the browser parse layout rules before painting the tiles.', 'Try adding a comment like `/* menu grid */` on the next line; browsers ignore it.'],
          ['Select the outer `.board` wrapper that holds both menu tiles.', 'Selector', '.board', 'Grid layout always starts on the parent container, which then arranges its direct children.', 'Rename `.board` here and in the HTML to `.menu` to confirm class names must match.'],
          ['Switch `.board` into CSS Grid layout mode.', 'display', 'grid', 'Without `display: grid`, `grid-template-columns` and `gap` have no effect on a normal block `<div>`.', 'Comment out `display: grid;` and watch the two tiles stack vertically again.'],
          ['Define two column tracks with a 1-to-2 width ratio.', 'Columns', '1fr 2fr', 'Using `fr` lets the browser subtract the gap first and share the remaining space cleanly.', 'Change `1fr 2fr` to `120px 1fr` to lock Filter at 120px while Cinnamon bun stretches.'],
          ['Put a `12px` gutter between neighbouring grid cells.', 'Gutter', '12px', '`gap` only adds space between tracks, keeping the outer left and right edges flush.', 'Change `12px` to `24px` to widen the space between the two cards without touching their padding.'],
          ['Close the `.board` declaration block.', 'Rule end', '}', 'Matching braces keep the `.board` properties separate from the `.tile` rule below.', 'Remove the closing brace briefly to see how CSS rules below it stop applying.'],
          ['Style each `.tile` with warm cream paper, a tan border, inner padding and rounded corners.', 'Card style', '.tile', 'Giving every cell visible padding and a border makes the underlying grid tracks easy to read.', 'Change `#fff4df` to `#eef6ef` to test a soft sage tile background.'],
          ['Close the `<style>` element before writing the HTML body.', 'Style end', '</style>', 'Everything after `</style>` is parsed as HTML elements rather than CSS declarations.', 'Leave `</style>` in place; forgetting it swallows the HTML below into the stylesheet.'],
          ['Create the `.board` container element that establishes the grid.', 'Container', '<div class="board">', 'Only direct children of `.board` become grid items placed into the two column tracks.', 'Add a third `.tile` inside `.board` to see Grid start a new row automatically.'],
          ['Place the first tile—Filter coffee—into column one (`1fr`).', 'Cell 1', 'Filter · £3', 'Grid places items in document order from left to right unless told otherwise.', 'Swap the two `.tile` lines to put Cinnamon bun in the narrow left column.'],
          ['Place the second tile—Cinnamon bun—into the wider column two (`2fr`).', 'Cell 2', 'Cinnamon bun · £4', 'The longer description fits comfortably because column two receives twice the free width.', 'Add another short phrase after `£4` to see the row grow taller to fit its tallest cell.'],
          ['Close the `.board` container to finish the two-column café menu.', 'Preview', 'Two warm cream menu tiles side by side: narrow Filter on the left and double-width Cinnamon bun on the right.', 'Closing the parent `<div>` ensures later sections sit cleanly below the grid.', 'Wrap a second `.board` below this one to reuse the same two-column layout for tea.'],
        ],
      },
      {
        title: 'Span featured cards across columns',
        idea: 'Today’s Baker’s Box deserves top billing across both columns while drinks sit neatly underneath. Grid items can span tracks.',
        labels: ['2 equal cols', 'Span 2', 'Hero on top'],
        board: ['rect', 'window hero latte bun', 'screen Span 2'],
        steps: [
          'Use `repeat(2, 1fr)` on `.specials` so the browser builds two identical columns without repeating `1fr` by hand.',
          'Give the first card both `.card` and `.hero`, then set `grid-column: span 2` on `.hero` so it stretches across both tracks.',
          'The remaining two cards flow naturally into row two, filling column one and column two beneath the featured banner.',
        ],
        code: `<style>
  .specials {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  .card { background: #f7f3eb; padding: 12px; border-radius: 8px; }
  .hero { grid-column: span 2; background: #ffe4b5; font-weight: 700; }
</style>
<section class="specials">
  <article class="card hero">Morning Baker’s Box — £9</article>
  <article class="card">Oat latte — £4</article>
  <article class="card">Cardamom bun — £3</article>
</section>`,
        output: 'A full-width amber Morning Baker’s Box banner spanning two columns above side-by-side Oat latte and Cardamom bun cards.',
        task: 'Change `repeat(2, 1fr)` to `repeat(3, 1fr)` and add a fourth card for `Matcha — £5`. Try setting `.hero` to `grid-column: 1 / -1` so it always spans the full row.',
        question: 'In a three-column grid, what does `grid-column: 1 / -1` do to a card?',
        choices: ['Hides the card off-screen', 'Spans the card from the first line to the last line', 'Moves the card into the final column only'],
        answer: 1,
        why: 'Positive line numbers count from the start (`1`), while `-1` counts from the trailing edge of the explicit grid, so `1 / -1` spans every column.',
        reading: [
          'How do `repeat()` and `span` work together?',
          '`repeat(2, 1fr)` is shorthand for writing `1fr 1fr`, and it shines when a layout grows to three, four or twelve columns. Once the grid has tracks, any child can claim extra room with `grid-column: span 2`. You can also name exact grid lines—`grid-column: 1 / 3` starts at vertical line 1 and stops at vertical line 3, covering two columns. Combining a base `.card` class with a modifier `.hero` class keeps shared padding and corners in one place.',
          'Watch out when spanning more columns than the grid defines: putting `grid-column: span 3` inside a two-column grid forces Grid to invent an extra implicit column, throwing off alignment.',
          'Why did we write `class="card hero"` instead of duplicating `.card` styles inside `.hero`?',
          'Listing two space-separated classes lets the banner inherit padding and rounded corners from `.card`, while `.hero` overrides only the background, weight and column span.',
        ],
        experiment: [
          'grid-column: span 2;',
          'grid-column: span 1;',
          'Changing the span to `1` confines the amber banner to the left column, pulling Oat latte up beside it and pushing Cardamom bun onto row two.',
          'Amber Morning Baker’s Box and Oat latte side by side on row one, with Cardamom bun alone on row two.',
        ],
        notes: [
          ['Open the `<style>` block for the specials board.', 'Style block', 'CSS rules start', 'Placing the grid and card styles together makes it easy to inspect how classes combine.', 'Add `body { background: #fffef9; }` inside `<style>` to tint the whole preview page.'],
          ['Target the `.specials` section that wraps all three menu cards.', 'Selector', '.specials', 'Semantic `<section>` elements work as grid containers just like `<div>` elements.', 'Inspect how `.specials` governs columns while `.card` only styles individual items.'],
          ['Enable CSS Grid on `.specials`.', 'display', 'grid', 'Grid controls both rows and columns at once, letting one item span multiple tracks.', 'Replace `grid` with `block` to see `.hero` lose its column-spanning context.'],
          ['Create two equal `1fr` columns using `repeat(2, 1fr)`.', 'Columns', '2 × 1fr', '`repeat()` avoids typing the same track size over and over and makes column counts easy to change.', 'Change `2` to `3` to see how a third column opens beside the bottom cards.'],
          ['Set a `10px` gap between both rows and columns.', 'Gutter', '10px', 'A single `gap` value applies to row gutters and column gutters simultaneously.', 'Try `gap: 16px 8px` to make the vertical gap between rows larger than the column gap.'],
          ['Close the `.specials` container rule.', 'Rule end', '}', 'Ending the container rule keeps track definitions clear of item styles.', 'Keep braces balanced so `.card` and `.hero` parse cleanly below.'],
          ['Give every `.card` a soft linen background, padding and rounded corners.', 'Base card', '.card', 'Shared styles on a base class prevent copy-pasting the same padding into every variant.', 'Increase `padding: 12px` to `18px` to give all three cards a roomier feel at once.'],
          ['Stretch `.hero` across two columns and highlight it in warm amber with bold text.', 'Featured', 'span 2', 'Because `.hero` appears after `.card`, its `background` overrides `#f7f3eb` via the cascade.', 'Change `span 2` to `1 / -1` so the banner spans the full row even if you add a third column.'],
          ['Close the `<style>` block.', 'Style end', '</style>', 'The browser now has all rules needed to lay out the three articles below.', 'Make sure no stray `}` sits outside `<style>`.'],
          ['Start the `.specials` grid section.', 'Container', '<section class="specials">', 'Using `<section>` groups the café’s featured specials semantically for assistive tools.', 'Add a heading outside `<section>` if you want a title above the whole grid.'],
          ['Render the featured Baker’s Box article with both `.card` and `.hero` classes.', 'Hero card', 'Baker’s Box · £9', 'Multiple classes compose cleanly: `.card` sets shape, while `.hero` sets prominence and span.', 'Remove `hero` from the class attribute to turn the banner back into an ordinary card.'],
          ['Render the Oat latte card in row two, column one.', 'Row 2, Col 1', 'Oat latte · £4', 'Because row one is completely filled by `.hero`, Grid starts a fresh row automatically.', 'Add `hero` to Oat latte as well to stack two full-width banners above Cardamom bun.'],
          ['Render the Cardamom bun card in row two, column two.', 'Row 2, Col 2', 'Cardamom bun · £3', 'Both lower cards match height automatically because grid items stretch to fill their row.', 'Add a second line of text to Cardamom bun and watch Oat latte stretch to match its height.'],
          ['Close the `.specials` grid section.', 'Preview', 'A full-width amber Morning Baker’s Box banner spanning two columns above side-by-side Oat latte and Cardamom bun cards.', 'Every open `<section>` tag must close so later content stays outside the grid.', 'Duplicate the third `<article>` to add a fourth item and complete another balanced row.'],
        ],
      },
      {
        title: 'Build a responsive auto-fit grid',
        idea: 'Your tea shelf looks great on a wide tablet, yet four fixed columns squash on a phone. Let CSS Grid fit as many jars as comfortably belong.',
        labels: ['Min 140px', 'Auto-fit', 'Fluid shelf'],
        board: ['array 140px 140px 140px', 'machine auto-fit', 'screen Fluid grid'],
        steps: [
          'Write `repeat(auto-fit, minmax(140px, 1fr))` on `.shelf` so the browser calculates how many `140px` columns fit in the current width.',
          'Each column is guaranteed at least `140px` wide (`minmax`) and grows (`1fr`) to absorb any leftover pixels so the row stays flush.',
          'Resize the preview pane: jars flow seamlessly from four across to two across to a single neat stack without a single media query.',
        ],
        code: `<style>
  .shelf {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 10px;
  }
  .jar { background: #eef6ef; border: 1px solid #9cc4a7; padding: 12px; border-radius: 8px; }
</style>
<div class="shelf">
  <div class="jar"><strong>Chai blend</strong></div>
  <div class="jar"><strong>Earl Grey</strong></div>
  <div class="jar"><strong>Mint tea</strong></div>
  <div class="jar"><strong>Roast beans</strong></div>
</div>`,
        output: 'Four sage-tinted tea and coffee jar tiles that pack across the row and wrap cleanly whenever space drops below 140px per column.',
        task: 'Change `140px` to `100px` and add two more jars (`Oolong`, `Decaf`). Notice how the grid packs more columns on wide views and still wraps gracefully on narrow views.',
        question: 'In `repeat(auto-fit, minmax(140px, 1fr))`, what does `140px` control?',
        choices: ['The exact fixed width of every tile forever', 'The narrowest width a column can shrink to before wrapping', 'The height of each row in pixels'],
        answer: 1,
        why: '`minmax(140px, 1fr)` sets a floor of `140px` and a ceiling of `1fr`. Once another `140px` column cannot fit, Grid wraps items onto a new row.',
        reading: [
          'How does `auto-fit` differ from `auto-fill`?',
          'Both keywords pack as many tracks as fit into the container using your `minmax()` floor. When you have fewer items than available tracks—say two jars on a very wide shelf—`auto-fit` collapses the empty tracks to zero so your two jars stretch across the full shelf. `auto-fill` keeps those empty ghost tracks open, leaving blank room on the right. For card grids and product shelves, `auto-fit` usually gives the balanced edge-to-edge look you expect.',
          'If a container is narrower than your minimum—for example a `120px` sidebar with `minmax(140px, 1fr)`—the card will overflow horizontally. In tight containers, wrap the floor with `min(140px, 100%)` so a single column can never exceed its parent.',
          'Why does `minmax(140px, 1fr)` remove the need for width breakpoints here?',
          'Instead of guessing device widths, you state the smallest readable size for a jar card (`140px`). The browser recomputes the column count automatically for every window size.',
        ],
        experiment: [
          'minmax(140px, 1fr)',
          'minmax(220px, 1fr)',
          'Raising the floor to `220px` fits fewer jars per row, turning a four-across shelf into wider cards stacked across more rows.',
          'Wider sage jar tiles arranged in fewer columns per row because each track requires at least 220px.',
        ],
        notes: [
          ['Begin the `<style>` block for the responsive tea shelf.', 'Style block', 'CSS rules start', 'A single grid rule can replace several screen-width breakpoints.', 'Notice how compact the stylesheet stays even though it handles every screen width.'],
          ['Select the `.shelf` container holding all four tea jars.', 'Selector', '.shelf', 'All auto-fit calculations happen on the grid container using its available width.', 'Add `max-width: 320px;` inside `.shelf` to simulate a narrow phone screen right away.'],
          ['Turn `.shelf` into a CSS Grid container.', 'display', 'grid', 'Auto-fit track generation is a built-in superpower of CSS Grid.', 'Switching to `display: flex` would ignore `grid-template-columns`.'],
          ['Pack as many columns as fit, each at least `140px` wide and growing to `1fr`.', 'Tracks', 'auto-fit 140px..1fr', 'The floor stops text from squishing, while `1fr` eliminates ragged empty space at the right edge.', 'Try replacing `auto-fit` with `auto-fill` and keeping only two jars to see the difference.'],
          ['Keep a tidy `10px` gap between every jar tile.', 'Gutter', '10px', 'Grid counts gaps before deciding how many `140px` tracks can fit on one row.', 'Change `10px` to `18px`; a wider gap can cause the last jar to wrap sooner.'],
          ['Close the `.shelf` rule.', 'Rule end', '}', 'Clear rule boundaries keep container layout separate from card styling.', 'Keep one rule for the grid container and one rule for the repeated item.'],
          ['Give each `.jar` a soft sage fill, crisp border, padding and rounded corners.', 'Tile style', '.jar', 'Consistent card styling makes wrapped rows look intentional at every width.', 'Add `text-align: center;` inside `.jar` to center each tea name inside its tile.'],
          ['Close the `<style>` element.', 'Style end', '</style>', 'Next comes the HTML shelf with its four jar items.', 'Verify every `<style>` has a matching `</style>`.'],
          ['Open the `.shelf` grid wrapper.', 'Container', '<div class="shelf">', 'Every child `.jar` flows automatically into the computed tracks.', 'Try removing two jars and watching the remaining two stretch across the full shelf.'],
          ['Add the first jar tile: Chai blend.', 'Item 1', 'Chai blend', '`<strong>` highlights the product name while staying compact inside narrow tracks.', 'Add `<br>£6` inside the jar to show prices without changing the grid rule.'],
          ['Add the second jar tile: Earl Grey.', 'Item 2', 'Earl Grey', 'Grid places Earl Grey into track two whenever at least two `140px` columns fit.', 'Swap `Earl Grey` for a longer name like `Smoky Lapsang Souchong` to see wrapping inside a tile.'],
          ['Add the third jar tile: Mint tea.', 'Item 3', 'Mint tea', 'On narrow widths this item starts row two automatically.', 'Notice you never had to assign an explicit row number to any jar.'],
          ['Add the fourth jar tile: Roast beans.', 'Item 4', 'Roast beans', 'With four items, both four-column and two-column layouts produce balanced rows.', 'Add a fifth jar to see how `auto-fit` stretches items on the final row.'],
          ['Close the `.shelf` container.', 'Preview', 'Four sage-tinted tea and coffee jar tiles that pack across the row and wrap cleanly whenever space drops below 140px per column.', 'The closed container completes a responsive shelf in just a few lines of CSS.', 'Wrap `.shelf` in a narrower container `style="max-width: 310px"` to watch it snap to two columns.'],
        ],
      },
    ],
  },
  {
    title: 'Positioning & layers',
    description: 'Pin badges onto cards, keep headings in sight while scrolling and stack overlapping layers with control.',
    lessons: [
      {
        title: 'Pin a badge with relative and absolute',
        idea: 'Fresh almond croissants just left the oven. Pin a small Fresh badge to the top-right corner of the pastry card without shifting its title.',
        labels: ['Anchor card', 'Pin badge', 'Top-right'],
        board: ['nested Card', 'pointer Fresh', 'screen Top-right'],
        steps: [
          'Give `.pastry` `position: relative`. The card stays right where it belongs in normal flow, yet becomes the coordinate box for absolute children.',
          'Give `.badge` `position: absolute` with `top: 10px` and `right: 10px` so it lifts out of normal flow and anchors neatly inside the card’s corner.',
          'Because the badge no longer pushes neighbouring elements aside, the `Almond croissant` heading sits cleanly in its padded space.',
        ],
        code: `<style>
  .pastry {
    position: relative;
    background: #fff7e8;
    border: 1px solid #d9b88c;
    border-radius: 10px;
    padding: 16px;
    max-width: 240px;
  }
  .badge { position: absolute; top: 10px; right: 10px; background: #b45309; color: #fff; font-size: 12px; padding: 2px 8px; border-radius: 99px; }
</style>
<article class="pastry">
  <span class="badge">Fresh</span>
  <h3>Almond croissant</h3>
</article>`,
        output: 'A warm cream Almond croissant card with an amber Fresh pill badge pinned cleanly to its top-right corner.',
        task: 'Move the badge slightly outside the corner by setting `top: -10px; right: 12px;`. Then add a `<p>Flaky butter layers — £4</p>` below the heading.',
        question: 'What happens if you remove `position: relative` from `.pastry` while keeping `position: absolute` on `.badge`?',
        choices: ['The badge disappears completely', 'The badge anchors to the page viewport instead of the card', 'The badge stays inside the top-right corner of the card'],
        answer: 1,
        why: 'An `absolute` element searches upward for its nearest positioned ancestor. Without `position: relative` on `.pastry`, it climbs all the way to the page.',
        reading: [
          'Why do `relative` and `absolute` work as a pair?',
          'By default every element is `position: static`, which means it ignores `top`, `right`, `bottom` and `left`. Setting `position: relative` on the card without any offsets leaves the card visually untouched, yet turns it into a positioning anchor—a containing block. Inside it, `position: absolute` removes the badge from normal document flow and measures `top: 10px` and `right: 10px` from the card’s own padding edges.',
          'Because an absolute badge floats above normal content, make sure long headings have enough right padding or room so text does not collide underneath the badge.',
          'Can you use negative numbers like `top: -8px` on an absolute badge?',
          'Yes! Negative offsets pull the badge slightly over the card’s border like a price sticker hanging off a menu card, as long as the parent does not clip it with `overflow: hidden`.',
        ],
        experiment: [
          'top: 10px; right: 10px;',
          'bottom: 10px; right: 10px;',
          'Swapping `top` for `bottom` anchors the Fresh pill `10px` up from the card’s bottom-right edge instead of the top.',
          'A cream Almond croissant card with the amber Fresh pill badge pinned to its bottom-right corner.',
        ],
        notes: [
          ['Open `<style>` to define the card anchor and corner badge.', 'Style block', 'CSS rules start', 'Positioning takes just two linked rules: one on the parent and one on the child.', 'Notice how the parent and child work together instead of fighting normal layout.'],
          ['Select the `.pastry` card container.', 'Selector', '.pastry', 'The card will act as the reference frame for anything pinned inside it.', 'Everything inside `.pastry` can measure offsets from this box once it is positioned.'],
          ['Set `position: relative` to make `.pastry` the anchor box.', 'Anchor', 'relative', 'Without `top` or `left`, `relative` keeps the card in its normal place while catching `absolute` children.', 'Remove this line temporarily and watch the Fresh pill jump to the corner of the whole preview.'],
          ['Paint the card with a warm cream background.', 'Fill', '#fff7e8', 'A soft tinted surface separates the card clearly from the surrounding white page.', 'Try `#f0f9ff` for a cool iced-coffee card palette.'],
          ['Draw a subtle `1px` caramel border around the card.', 'Border', '1px solid #d9b88c', 'The crisp border shows exactly where the card’s edges sit relative to the pinned badge.', 'Change `1px` to `2px` for a bolder hand-drawn menu card outline.'],
          ['Round the card corners to `10px`.', 'Corners', '10px', 'Soft corners pair naturally with the pill-shaped badge inside.', 'Try `0px` to compare sharp corners with rounded ones.'],
          ['Give the card `16px` of inner breathing room.', 'Padding', '16px', 'Padding keeps the heading away from the card border and gives the badge comfortable clearance.', 'Increase top padding to `26px` if you want extra clearance between the badge and title.'],
          ['Cap the card’s width at `240px` so the pinned corner stays close to the title.', 'Max width', '240px', '`max-width` keeps the card compact on wide screens while letting it shrink on tiny ones.', 'Change `240px` to `320px` and notice the badge stays glued to the right edge as the card widens.'],
          ['Close the `.pastry` card rule.', 'Rule end', '}', 'With the anchor box ready, the next rule pins the badge inside it.', 'Keep anchor and pinned child rules adjacent so future readers see the relationship immediately.'],
          ['Pin `.badge` `10px` from the top-right corner with white text on warm amber.', 'Pinned pill', 'absolute (10px, 10px)', '`border-radius: 99px` turns a padded inline badge into a smooth pill.', 'Change `right: 10px` to `left: 10px` to pin the badge on the top-left corner instead.'],
          ['Close the `<style>` block.', 'Style end', '</style>', 'Next we place the badge inside the `<article>` so `.pastry` is its ancestor.', 'Moving `<span class="badge">` outside `<article>` would break the relative anchor link.'],
          ['Open the `.pastry` article card.', 'Card', '<article class="pastry">', 'An `<article>` fits a self-contained menu item that makes sense on its own.', 'Every child inside this `<article>` shares its coordinate system.'],
          ['Place the `Fresh` badge span inside the card.', 'Badge', 'Fresh', 'Because `.badge` is absolute, its source order does not push `<h3>` downward.', 'Change `Fresh` to `New` or `Warm` and notice the pill resizes around the text automatically.'],
          ['Add the pastry heading inside the card.', 'Heading', 'Almond croissant', 'The heading stays in normal document flow, unaffected by the absolute badge.', 'Make the title longer like `Toasted almond butter croissant` to see why right clearance matters.'],
          ['Close the `.pastry` article.', 'Preview', 'A warm cream Almond croissant card with an amber Fresh pill badge pinned cleanly to its top-right corner.', 'The finished card combines normal flow for text with absolute pinning for the corner tag.', 'Duplicate the entire `<article>` block to see each card pin its own independent badge.'],
        ],
      },
      {
        title: 'Keep a header sticky while scrolling',
        idea: 'Customers scrolling down a long drinks list lose track of which section they are reading. Pin the Hot drinks bar so it stays in sight.',
        labels: ['Scroll box', 'Stick at 0', 'Always visible'],
        board: ['page Menu', 'lock top: 0', 'screen Sticky bar'],
        steps: [
          'Give `.menu-box` a `max-height: 150px` and `overflow-y: auto` so the café menu scrolls cleanly inside a compact frame.',
          'Set `position: sticky` and `top: 0` on `.bar`. The header starts in normal flow, then locks to the top edge the moment you scroll past it.',
          'Give `.list` a `min-height: 240px` so there is plenty of vertical room to scroll and watch the espresso bar stay pinned.',
        ],
        code: `<style>
  .menu-box { max-height: 150px; overflow-y: auto; border: 1px solid #d7cfc2; border-radius: 8px; }
  .bar {
    position: sticky;
    top: 0;
    background: #2c241e;
    color: #fffef9;
    padding: 8px 12px;
  }
  .list { min-height: 240px; padding: 12px; }
</style>
<div class="menu-box">
  <header class="bar">Hot drinks</header>
  <div class="list"><p>Espresso — £3</p><p>Flat white — £4</p><p>Matcha — £5</p><p>Hot cocoa — £4</p></div>
</div>`,
        output: 'A scrollable café drinks box with a dark espresso Hot drinks bar that stays pinned at the top as you scroll through the items.',
        task: 'Add a second `<header class="bar">Cold drinks</header>` and another `.list` inside `.menu-box`. Scroll down and watch Cold drinks gently push Hot drinks away.',
        question: 'Why did `position: sticky` require `top: 0` on `.bar`?',
        choices: ['`top: 0` sets the header’s text color', 'Without a threshold like `top`, sticky never knows where to lock', '`top: 0` is only needed for mobile browsers'],
        answer: 1,
        why: '`position: sticky` acts like normal flow until the element reaches the offset you declare—such as `top: 0`. Without an offset, it never sticks.',
        reading: [
          'How is `sticky` different from `fixed`?',
          '`position: fixed` tears an element out of normal flow and glues it to the browser viewport forever, often covering content underneath unless you add manual top padding. `position: sticky` is gentler: the element keeps its place in normal flow, takes up real height, and only sticks while its parent scroll container is on screen. Once the parent ends, the sticky header scrolls away cleanly with it.',
          'The number one reason `position: sticky` fails in real projects is an ancestor with `overflow: hidden` or `overflow: clip`. Sticky needs the scrolling ancestor to actually scroll—or use `overflow: clip` only where you do not expect scrolling—and always check that you wrote a `top` (or `bottom`) threshold.',
          'Why does `.bar` need an opaque `background` color?',
          'Scrolling items pass directly behind a sticky header. Without a solid background like `#2c241e`, the drink names would show right through the header text and turn unreadable.',
        ],
        experiment: [
          'position: sticky;',
          'position: static;',
          'Switching back to `static` turns off sticking, so the dark Hot drinks header scrolls up and disappears out of view as you move down the list.',
          'A scrollable drinks box whose dark Hot drinks header scrolls away out of sight when you scroll down.',
        ],
        notes: [
          ['Start `<style>` for the scrollable menu panel and sticky header.', 'Style block', 'CSS rules start', 'Sticky positioning works both on the full page and inside a scrollable box like this one.', 'Try scrolling inside the preview pane to feel the sticky bar lock in place.'],
          ['Create a `150px`-tall scrollable window with a crisp border.', 'Scroll box', 'max-height: 150px', '`overflow-y: auto` shows a vertical scrollbar whenever the inner drinks list grows taller than `150px`.', 'Change `150px` to `110px` to give yourself even more scroll distance to test.'],
          ['Select the `.bar` header that titles the drinks list.', 'Selector', '.bar', 'Keeping the header as a direct child of `.menu-box` lets it stick for the full height of the box.', 'Add `font-weight: 700;` inside `.bar` to make the section title stand out more.'],
          ['Enable sticky positioning on `.bar`.', 'position', 'sticky', 'Sticky blends relative flow with fixed-like pinning while staying safely inside its parent.', 'Change `sticky` to `fixed` briefly and notice how the bar escapes the box entirely.'],
          ['Tell the sticky bar to lock at `0px` from the top edge of `.menu-box`.', 'Threshold', 'top: 0', 'You can also set `top: 8px` to leave a small gap above the bar when it pins.', 'Try `top: 8px` and scroll down to see the header float 8 pixels below the top edge.'],
          ['Give `.bar` a solid dark espresso background so scrolling lines never bleed through.', 'Background', '#2c241e', 'Transparent sticky headers look messy as text glides behind them.', 'Remove `background: #2c241e;` briefly to see why an opaque fill matters.'],
          ['Set warm off-white text for crisp contrast against the espresso bar.', 'Text color', '#fffef9', 'High contrast keeps the pinned title legible at a glance while scrolling.', 'Pair dark `#2c241e` with `#fffef9` for well over 12:1 contrast.'],
          ['Add comfortable padding inside the sticky bar.', 'Padding', '8px 12px', 'Horizontal padding aligns the title neatly with the drink list below.', 'Match the `12px` left padding on both `.bar` and `.list` so edges line up cleanly.'],
          ['Close the `.bar` rule.', 'Rule end', '}', 'Next we ensure the drinks list is tall enough to trigger scrolling.', 'Every rule inside `<style>` needs its closing brace.'],
          ['Give `.list` a `min-height: 240px` and `12px` padding so the box always scrolls.', 'List area', 'min-height: 240px', '`min-height` guarantees vertical scroll travel even with just four short items.', 'Add two more `<p>` drink lines to see `.list` expand naturally past `240px`.'],
          ['Close `<style>`.', 'Style end', '</style>', 'Now build the scrollable wrapper, sticky header and drinks list in HTML.', 'Remember that sticky only sticks within its nearest scrolling container.'],
          ['Open the scrollable `.menu-box` container.', 'Container', '<div class="menu-box">', 'Because `.menu-box` owns `overflow-y: auto`, it defines the scroll boundary for `.bar`.', 'If you removed `.menu-box` styles, `.bar` would stick to the iframe viewport instead.'],
          ['Place the semantic `<header class="bar">` at the top of the drinks section.', 'Sticky bar', 'Hot drinks', 'Using `<header>` communicates that this bar introduces the list beneath it.', 'Change `Hot drinks` to `Morning Espresso Bar` and scroll to verify it stays put.'],
          ['Fill `.list` with four café drinks so the user can scroll underneath the sticky bar.', 'Items', '4 drinks', 'Each `<p>` adds vertical height that glides smoothly behind `.bar`.', 'Add `<p>Chai latte — £4</p><p>Mocha — £4</p>` for an even longer scroll test.'],
          ['Close `.menu-box` to complete the scrollable sticky panel.', 'Preview', 'A scrollable café drinks box with a dark espresso Hot drinks bar that stays pinned at the top as you scroll through the items.', 'The sticky header stays visible for the entire scroll range of `.menu-box`.', 'Place a second sticky `<header>` halfway down to experience stacked section headers.'],
        ],
      },
      {
        title: 'Stack overlapping cards with z-index',
        idea: 'Two café order tickets overlap on the counter rail. Use `z-index` and a soft shadow to decide which ticket sits cleanly on top.',
        labels: ['Two layers', 'Raise z-index', 'Front card'],
        board: ['stack z:1 z:2', 'swap #11 #12', 'screen Front card'],
        steps: [
          'Give `.tray` `position: relative` and a fixed height so both absolutely positioned `.ticket` cards share the same overlapping canvas.',
          'Add `box-shadow` to `.ticket` so the front card casts a soft shadow onto the card underneath, making depth effortless to read.',
          'Set `z-index: 1` on `.back` and `z-index: 2` on `.front`. Higher numbers stack closer to the viewer inside the same stacking context.',
        ],
        code: `<style>
  .tray { position: relative; height: 110px; }
  .ticket {
    position: absolute;
    width: 170px;
    padding: 12px;
    border-radius: 10px;
    box-shadow: 0 6px 14px rgba(24, 32, 40, 0.14);
  }
  .back { top: 8px; left: 8px; background: #e9e2d6; z-index: 1; }
  .front { top: 34px; left: 56px; background: #ffe4b5; z-index: 2; }
</style>
<div class="tray">
  <div class="ticket back">Order #11 · Tea</div>
  <div class="ticket front">Order #12 · Bun</div>
</div>`,
        output: 'Two overlapping order tickets with soft shadows: amber Order #12 stacked cleanly in front of linen Order #11.',
        task: 'Add a third card `.urgent` at `top: 56px; left: 104px; background: #fecaca; z-index: 3;` for `Order #13 · Rush`. Then lower its `z-index` to `0` to slip it behind both tickets.',
        question: 'Why does `z-index: 10` sometimes seem to do nothing on a plain `<div>`?',
        choices: ['`z-index` only accepts numbers below 10', '`z-index` only applies to positioned elements (or flex/grid items)', '`z-index` requires a `border` to activate'],
        answer: 1,
        why: 'On a normal `position: static` element outside a flex or grid container, the browser ignores `z-index`. Add `position: relative` (or `absolute`, `sticky`, `fixed`) first.',
        reading: [
          'What is a stacking context?',
          'Think of a stacking context like a sealed folder of layers. Inside `.tray`, `.back` (`z-index: 1`) and `.front` (`z-index: 2`) compete directly, so `2` wins. If a parent element creates its own stacking context—for instance with `position: relative; z-index: 1` or `opacity: 0.99`—then a child with `z-index: 9999` inside that folder still cannot rise above a sibling folder that has `z-index: 2`. Keeping `z-index` values small and organised (`1`, `2`, `3`) makes layer bugs easy to untangle.',
          'Avoid racing up to `z-index: 99999` whenever a modal or badge hides behind something. First check whether the element is positioned, then check whether an ancestor created a lower stacking context.',
          'What happens if two positioned siblings have the exact same `z-index`?',
          'CSS falls back to HTML document order: whichever element appears later in the markup paints on top of the earlier one.',
        ],
        experiment: [
          'z-index: 1;',
          'z-index: 3;',
          'Raising `.back` from `1` to `3` beats `.front` (`2`), bringing Order #11 forward so it overlaps Order #12 even though it comes earlier in the HTML.',
          'Two overlapping order tickets with linen Order #11 now stacked in front of amber Order #12.',
        ],
        notes: [
          ['Open `<style>` for the overlapping counter tickets.', 'Style block', 'CSS rules start', 'Layering combines `position`, coordinates, shadows and `z-index`.', 'Look at how `.ticket` holds shared shape while `.back` and `.front` control position and depth.'],
          ['Make `.tray` a `110px`-tall `relative` anchor for the overlapping cards.', 'Canvas', 'relative · 110px', 'Because absolute children leave normal flow, `.tray` needs an explicit `height` so it does not collapse to `0px`.', 'Remove `height: 110px;` briefly to see `.tray` collapse behind the tickets.'],
          ['Start the shared `.ticket` rule for both order cards.', 'Selector', '.ticket', 'Sharing `.ticket` guarantees both cards have matching width, padding and shadow.', 'Both HTML cards carry `ticket` plus a layer class (`back` or `front`).'],
          ['Position every `.ticket` absolutely inside `.tray`.', 'position', 'absolute', 'Absolute positioning lets cards overlap freely and activates `z-index`.', 'Without `position: absolute`, the two cards would stack vertically without overlapping.'],
          ['Give each ticket a crisp `170px` width.', 'Width', '170px', 'Fixed card width creates a predictable overlap region between `left: 8px` and `left: 56px`.', 'Try widening to `200px` to increase how much the two tickets overlap.'],
          ['Add `12px` inner padding so the order text breathes.', 'Padding', '12px', 'Padding keeps text cleanly inside the rounded card edges.', 'Increase padding to `16px` for chunkier kitchen tickets.'],
          ['Round the ticket corners to `10px`.', 'Corners', '10px', 'Rounded edges soften the overlap where the front card crosses the back card.', 'Try `4px` for a sharper printed-receipt feel.'],
          ['Cast a subtle drop shadow below each ticket.', 'Shadow', '0 6px 14px', 'A soft translucent shadow (`0.14` alpha) signals elevation far more naturally than a harsh black outline.', 'Increase `0.14` to `0.28` to make the front card appear lifted higher off the counter.'],
          ['Close the shared `.ticket` rule.', 'Rule end', '}', 'Next we place each ticket at its own coordinates and stacking layer.', 'Keep coordinate offsets in modifier classes so `.ticket` stays reusable.'],
          ['Place `.back` near the top-left in linen at `z-index: 1`.', 'Layer 1', 'z-index: 1', 'Setting `z-index: 1` gives this card an explicit spot in the layer stack.', 'Raise `z-index: 1` to `z-index: 3` to lift Order #11 right in front of Order #12.'],
          ['Place `.front` lower and to the right in warm amber at `z-index: 2`.', 'Layer 2', 'z-index: 2', 'Because `2 > 1`, Order #12 paints over the corner of Order #11.', 'Change `left: 56px` to `left: 24px` to overlap more of the back ticket.'],
          ['Close `<style>`.', 'Style end', '</style>', 'Now add the tray wrapper and both order cards in HTML.', 'Remember that `z-index` overrides HTML order when values differ.'],
          ['Open the `.tray` container.', 'Container', '<div class="tray">', 'Both tickets measure `top` and `left` from this box’s top-left corner.', 'Adding a dashed border to `.tray` lets you see the exact coordinate box.'],
          ['Add Order #11 with `.ticket` and `.back`.', 'Back card', 'Order #11 · Tea', 'Even though this card comes first in HTML, raising its `z-index` can bring it to the front.', 'Try adding `<br>2 mins ago` to see how taller cards overlap.'],
          ['Add Order #12 with `.ticket` and `.front`.', 'Front card', 'Order #12 · Bun', 'Warm amber color plus `z-index: 2` draws the barista’s eye to the newest ticket first.', 'Set both cards to `z-index: 1`; Order #12 still stays on top because it comes later in HTML.'],
          ['Close `.tray` to finish the layered stack.', 'Preview', 'Two overlapping order tickets with soft shadows: amber Order #12 stacked cleanly in front of linen Order #11.', 'Explicit `z-index` values make overlapping UI predictable even when markup changes.', 'Try swapping the two `<div>` lines in HTML—with `z-index: 2`, Order #12 stays on top!'],
        ],
      },
    ],
  },
  {
    title: 'Responsive design & states',
    description: 'Respond to narrow screens, reward hover and keyboard focus and share colors through reusable CSS variables.',
    lessons: [
      {
        title: 'Adapt layouts with media queries',
        idea: 'Two side-by-side café panes feel airy on a laptop, yet cramped on a phone. A media query switches the grid to one column on narrow screens.',
        labels: ['Wide: 2 cols', 'Check width', 'Narrow: 1 col'],
        board: ['test <=480px', 'swap 2col 1col', 'screen Stacked'],
        steps: [
          'Start `.counter` as a two-column grid (`1fr 1fr`) so Drinks and Bakes sit side by side when there is plenty of width.',
          'Wrap an override inside `@media (max-width: 480px) { ... }`. The browser activates those rules only while the viewport is `480px` wide or narrower.',
          'Inside the query, change `grid-template-columns` to `1fr`. Everything else—gap, background and padding—stays inherited without repeating a line.',
        ],
        code: `<style>
  .counter {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
  .pane { background: #f4efe6; padding: 12px; border-radius: 8px; }
  @media (max-width: 480px) {
    .counter { grid-template-columns: 1fr; }
  }
</style>
<div class="counter">
  <div class="pane"><strong>Drinks</strong><br>Tea, Latte</div>
  <div class="pane"><strong>Bakes</strong><br>Bun, Tart</div>
</div>`,
        output: 'Two warm stone menu panes side by side on wide screens that stack into a single vertical column at 480px or narrower.',
        task: 'Add `.pane { background: #fff4df; }` inside the `@media` block as well so you can see the moment the breakpoint activates when resizing.',
        question: 'In the stylesheet above, why should the `@media (max-width: 480px)` block come AFTER the base `.counter` rule?',
        choices: ['CSS forbids `@media` near the top of a file', 'Equal-specificity rules rely on source order, so the later rule overrides the earlier one', 'Media queries only affect classes declared right above them'],
        answer: 1,
        why: 'A `@media` wrapper does not add specificity. Because `.counter` has the same specificity in both places, the later rule wins when the query matches.',
        reading: [
          'What is mobile-first versus desktop-first?',
          'Here we started with two columns and used `max-width: 480px` to stack them on narrow screens. Many teams flip that around—writing the single-column phone layout first, then adding `@media (min-width: 480px)` to expand into two columns on wider screens. Both approaches work; the mobile-first style often produces less CSS because narrow single-column layouts need very few overrides.',
          'Never forget `<meta name="viewport" content="width=device-width, initial-scale=1">` in a full HTML page’s `<head>`. Without it, mobile browsers pretend to be `980px` wide and your `max-width: 480px` media query will never trigger on a real phone.',
          'Do you need to re-declare `display: grid` and `gap: 10px` inside the `@media` block?',
          'No! Only write the properties that actually change at that breakpoint. The browser merges the matching `@media` declarations onto the base `.counter` rule.',
        ],
        experiment: [
          'max-width: 480px',
          'max-width: 1200px',
          'Widening the breakpoint to `1200px` matches desktop preview panes too, immediately stacking Drinks above Bakes in one column.',
          'Drinks and Bakes menu panes stacked vertically in a single column because the 1200px media query now matches.',
        ],
        notes: [
          ['Open `<style>` for the responsive two-pane counter board.', 'Style block', 'CSS rules start', 'Media queries live right inside your normal CSS stylesheet.', 'Keep breakpoints close to the component rules they modify so changes stay obvious.'],
          ['Select `.counter`, the parent container for Drinks and Bakes.', 'Selector', '.counter', 'Changing columns on the parent rearranges both child panes cleanly.', 'Both the base rule and the `@media` override target this same selector.'],
          ['Enable CSS Grid on `.counter`.', 'display', 'grid', 'Grid stays active across every screen size; only the column count changes.', 'You do not need to repeat `display: grid` inside the media query.'],
          ['Set two equal `1fr 1fr` columns for wider viewports.', 'Default cols', '1fr 1fr', 'This base rule applies whenever the viewport is wider than `480px`.', 'Change `1fr 1fr` to `2fr 1fr` to make Drinks twice as wide on desktop.'],
          ['Add a `10px` gutter between the panes.', 'Gutter', '10px', 'When the panes stack on narrow screens, the same `10px` gap separates them vertically.', 'Try `gap: 16px` to open extra breathing room in both layouts.'],
          ['Close the base `.counter` rule.', 'Rule end', '}', 'Next we style the panes before adding the narrow-screen override.', 'Keeping the base styles above `@media` lets the cascade override cleanly.'],
          ['Style each `.pane` with a soft stone background, padding and rounded corners.', 'Pane style', '.pane', 'Neither pane needs a fixed width—the grid tracks size them at every breakpoint.', 'Avoid putting fixed widths like `width: 240px` on `.pane` so it stays fluid.'],
          ['Open a media query that activates at `480px` viewport width or narrower.', 'Breakpoint', 'max-width: 480px', 'Think of `@media` as an `if` check that the browser re-evaluates whenever the window resizes.', 'Change `480px` to `1200px` to preview the stacked mobile layout right away.'],
          ['Switch `.counter` to a single `1fr` column while the media query matches.', 'Narrow cols', '1fr', 'Only the changed property belongs inside `@media`; everything else stays intact.', 'Add `gap: 6px;` right after `1fr;` to tighten vertical spacing on phones.'],
          ['Close the `@media` block with its matching `}`.', 'Media end', '}', 'Notice that `@media` wraps full rules, so it has its own outer curly braces.', 'Missing this outer `}` is one of the most common CSS syntax slips.'],
          ['Close `<style>`.', 'Style end', '</style>', 'Next we build the two panes in HTML.', 'One HTML structure serves both phone and desktop with zero duplication.'],
          ['Open the `.counter` grid container.', 'Container', '<div class="counter">', 'The markup stays identical regardless of screen width.', 'Add a third `.pane` for `Beans` to see how it wraps in both layouts.'],
          ['Render the Drinks pane.', 'Pane 1', 'Drinks · Tea, Latte', 'On desktop this sits on the left; on narrow screens it becomes the top card.', 'Add another drink after `Latte` to check readability in narrow columns.'],
          ['Render the Bakes pane.', 'Pane 2', 'Bakes · Bun, Tart', 'On narrow screens this moves underneath Drinks with `10px` of space between them.', 'Notice both panes span 100% of `.counter` once stacked.'],
          ['Close `.counter` to finish the responsive layout.', 'Preview', 'Two warm stone menu panes side by side on wide screens that stack into a single vertical column at 480px or narrower.', 'Clean breakpoints keep content readable without horizontal scrolling.', 'Test narrow vs wide by tweaking `480px` up and down in the editor.'],
        ],
      },
      {
        title: 'Style hover and keyboard focus states',
        idea: 'A flat button looks dead until it reacts. Reward pointer hovers with a warm color shift and keyboard Tab navigation with a crisp focus ring.',
        labels: ['Rest state', 'Hover tint', 'Focus ring'],
        board: ['cup', 'test hover/tab', 'check Ring on'],
        steps: [
          'Style `.order-btn` with high-contrast ink, generous padding and `cursor: pointer` so visitors recognise it as clickable at a glance.',
          'Add `.order-btn:hover` to warm the background from dark espresso to caramel amber while a mouse pointer rests over the button.',
          'Add `.order-btn:focus-visible` with a bold `outline` and `outline-offset` so keyboard visitors pressing Tab always know exactly where focus sits.',
        ],
        code: `<style>
  .order-btn {
    background: #2c241e;
    color: #fffef9;
    border: none;
    padding: 10px 18px;
    border-radius: 8px;
    cursor: pointer;
  }
  .order-btn:hover { background: #b45309; }
  .order-btn:focus-visible { outline: 3px solid #2563eb; outline-offset: 3px; }
</style>
<button class="order-btn" type="button">Add oat latte</button>`,
        output: 'A dark espresso Add oat latte button that turns warm amber on hover and shows a clear blue focus ring when tabbed to.',
        task: 'Add an `.order-btn:active { background: #78350f; }` rule after `:hover` so the button darkens slightly while pressed down. Test both clicking and pressing Tab in the preview.',
        question: 'Why is `:focus-visible` often preferred over `:focus` for styling focus rings?',
        choices: ['`:focus-visible` hides the button from screen readers', '`:focus-visible` shows the ring for keyboard navigation without flashing it on every mouse click', '`:focus-visible` only works on links, never buttons'],
        answer: 1,
        why: '`:focus-visible` keeps keyboard Tab navigation unmistakably clear while avoiding lingering focus outlines after casual mouse clicks.',
        reading: [
          'Why use `outline` instead of `border` for focus rings?',
          'Adding a `3px` border on focus changes the button’s box size by 6 pixels and jolts neighbouring elements sideways. An `outline` paints outside the border box without taking up any layout space, so nothing ever jumps. Pairing `outline` with `outline-offset: 3px` leaves a clean halo of breathing room between the dark button edge and the blue ring, making it visible even against dark backgrounds.',
          'Never write `outline: none` without replacing it with an equally visible focus style. Keyboard-only users—and anyone tabbing quickly through a form—rely on that ring to know which control will activate when they press Enter or Space.',
          'What does `type="button"` do on a `<button>` element?',
          'Inside a `<form>`, a button without `type` defaults to `type="submit"` and submits the form unexpectedly. Writing `type="button"` explicitly marks it as a regular action button.',
        ],
        experiment: [
          'background: #b45309;',
          'background: #166534;',
          'Changing the `:hover` fill from amber to deep sage green shifts the button’s pointer feedback while leaving its resting and focus styles intact.',
          'A dark espresso Add oat latte button that shifts to deep sage green on hover and shows a blue focus ring on Tab.',
        ],
        notes: [
          ['Open `<style>` for the interactive café order button.', 'Style block', 'CSS rules start', 'Interactive controls communicate three states clearly: rest, hover and keyboard focus.', 'Try hovering and pressing Tab inside the preview to feel each state.'],
          ['Select the `.order-btn` button in its resting state.', 'Selector', '.order-btn', 'Define the button’s default look first, then layer state pseudo-classes underneath.', 'State rules like `:hover` inherit every property they do not override.'],
          ['Fill the resting button with dark roasted espresso.', 'Background', '#2c241e', 'A solid dark fill anchors the primary call to action on a light cream page.', 'Try `#1f2937` for a cooler slate button tone.'],
          ['Set crisp warm-white text inside the button.', 'Text color', '#fffef9', 'Strong color contrast keeps the label easy to read both at rest and on hover.', 'Always verify text remains readable against your `:hover` color too.'],
          ['Remove the browser’s default grey bevel border.', 'Border', 'none', 'Clearing default borders gives you a clean, consistent button across macOS, Windows and mobile.', 'Try `border: 2px solid #2c241e` if you prefer an outlined ghost button style.'],
          ['Give the label `10px` vertical and `18px` horizontal padding.', 'Padding', '10px 18px', 'Generous padding creates a comfortable click and tap target without cramping the text.', 'Buttons feel easiest to tap when they reach at least 40–44px tall.'],
          ['Round the button corners to `8px`.', 'Corners', '8px', 'The focus outline automatically follows the button’s rounded corners in modern browsers.', 'Change `8px` to `99px` to turn it into a pill button with a matching pill focus ring.'],
          ['Show a pointing hand cursor on hover.', 'Cursor', 'cursor: pointer', 'A pointer cursor confirms that the button responds to clicks.', 'Never put `cursor: pointer` on non-interactive text—it misleads visitors.'],
          ['Close the resting `.order-btn` rule.', 'Rule end', '}', 'Now layer the `:hover` and `:focus-visible` pseudo-classes below.', 'Putting pseudo-classes after the base rule ensures they override the resting fill.'],
          ['Shift the button to warm caramel amber while a pointer hovers over it.', 'Hover state', ':hover → #b45309', 'Immediate color feedback assures visitors that the control is alive and ready.', 'Keep white text readable on hover—`#b45309` with `#fffef9` stays clear and legible.'],
          ['Draw a crisp `3px` blue outline spaced `3px` away when focused via keyboard.', 'Keyboard focus', ':focus-visible', '`outline` never shifts surrounding layout, and `outline-offset` separates the ring from the dark button.', 'Click inside the preview and press Tab to watch the blue focus ring appear.'],
          ['Close `<style>`.', 'Style end', '</style>', 'Next comes the native `<button>` element.', 'Always prefer `<button>` over a styled `<div>` so keyboard Tab, Enter and Space work free of charge.'],
          ['Render the accessible café action button.', 'Preview', 'A dark espresso Add oat latte button that turns warm amber on hover and shows a clear blue focus ring when tabbed to.', 'Native `<button type="button">` gives screen readers, keyboards and mice the right behavior automatically.', 'Duplicate the button with `Add cinnamon bun` so you can Tab back and forth between two controls.'],
        ],
      },
      {
        title: 'Share theme tokens with CSS variables',
        idea: 'Your café accent color shows up on stripes, badges and buttons. Store it once in `:root` so a seasonal rebrand takes one single edit.',
        labels: ['Set in :root', 'Read var()', 'One edit'],
        board: ['record --accent #b45309', 'pipe var()', 'screen Branded'],
        steps: [
          'Declare `--accent` and `--paper` inside `:root`. The double dash tells CSS you are creating custom properties available everywhere on the page.',
          'Read those tokens with `var(--accent)` and `var(--paper)` on `.sign` and `.tag` instead of repeating raw hex codes in multiple rules.',
          'Change `--accent` once in `:root` and watch both the left border stripe and the order button update together immediately.',
        ],
        code: `<style>
  :root {
    --accent: #b45309;
    --paper: #fff7e8;
  }
  .sign { background: var(--paper); border-left: 4px solid var(--accent); padding: 12px 14px; border-radius: 6px; }
  .tag { background: var(--accent); color: #fff; border: none; padding: 6px 12px; border-radius: 6px; }
</style>
<section class="sign">
  <h3>Roast of the week</h3>
  <button class="tag" type="button">Order pour-over</button>
</section>`,
        output: 'A warm cream Roast of the week callout with an amber left stripe and matching amber Order pour-over button driven by CSS variables.',
        task: 'Add `--radius: 10px;` inside `:root` and replace both `border-radius: 6px` values with `var(--radius)`. Change `--radius` once to reshape the card and button together.',
        question: 'What happens if you write `color: var(--ink, #182028)` when `--ink` has not been defined?',
        choices: ['The whole stylesheet fails to load', 'The browser uses `#182028` as the fallback value', 'The text turns transparent'],
        answer: 1,
        why: 'The second argument inside `var()` is a safe fallback. If `--ink` is missing, CSS applies `#182028` cleanly.',
        reading: [
          'Why store design tokens in `:root`?',
          '`:root` matches the top-level `<html>` element. Because CSS custom properties inherit down the entire document tree, declaring `--accent` and `--paper` in `:root` makes them readable by every component on the page. Even better, a specific section or dark-mode class can override `--accent` locally—and every child inside that section adopts the new theme automatically without touching its selectors.',
          'Custom property names are case-sensitive: `--accent` and `--Accent` are two different variables. Stick to lowercase kebab-case names like `--surface-warm` or `--accent-hover` so typos stand out right away.',
          'Can CSS variables hold values other than colors?',
          'Yes! You can store spacing (`--gap: 12px`), font stacks, shadows or corner radii—anything valid on the right-hand side of a CSS declaration.',
        ],
        experiment: [
          '--accent: #b45309;',
          '--accent: #0f766e;',
          'Updating `--accent` once in `:root` switches both the callout’s left stripe and the Order pour-over button from warm amber to deep teal simultaneously.',
          'A cream Roast of the week callout with a deep teal left stripe and matching deep teal Order pour-over button.',
        ],
        notes: [
          ['Open `<style>` to declare shared theme tokens and apply them.', 'Style block', 'CSS rules start', 'Tokens turn scattered magic hex codes into named design decisions.', 'Watch how `--accent` flows into two separate components below.'],
          ['Select `:root`, the top-level document element.', 'Scope', ':root', 'Variables declared on `:root` cascade down to every element inside `<body>`.', 'You can also override a variable on a single `<section>` to theme just one card.'],
          ['Define `--accent` as warm café amber `#b45309`.', 'Token 1', '--accent: #b45309', 'Every custom property must begin with two dashes (`--`).', 'Change `#b45309` to `#7c3aed` to test a berry-purple café theme in one edit.'],
          ['Define `--paper` as soft cream `#fff7e8`.', 'Token 2', '--paper: #fff7e8', 'Naming tokens by role (`--paper`, `--accent`) reads cleaner than naming by color (`--orange`).', 'Try `#f0fdf4` for a fresh mint-paper callout background.'],
          ['Close the `:root` token block.', 'Rule end', '}', 'Keeping all theme tokens together at the top makes rebranding effortless.', 'Add `--ink: #182028;` before this brace if you want a named text color too.'],
          ['Style `.sign` using `var(--paper)` for its background and `var(--accent)` for its left stripe.', 'Callout', '.sign uses tokens', 'Reading `var(--accent)` links the stripe directly to your single source of truth.', 'Change `4px` to `6px` for a bolder accent bar along the left edge.'],
          ['Style the `.tag` button with the same `var(--accent)` fill and crisp white text.', 'Button', '.tag uses --accent', 'Sharing `--accent` guarantees the stripe and button never drift out of sync.', 'Try adding `cursor: pointer;` inside `.tag` so hovering shows a hand pointer.'],
          ['Close `<style>`.', 'Style end', '</style>', 'Next we build the café callout card and action button in HTML.', 'Notice the HTML does not know which hex color is active—it only names roles.'],
          ['Open the `.sign` callout section.', 'Callout box', '<section class="sign">', 'Inside `.sign`, both the border and child button inherit the `:root` tokens.', 'Try adding `style="--accent: #0f766e"` onto `<section>` to override the token locally!'],
          ['Display the weekly roast heading.', 'Heading', 'Roast of the week', 'Clean hierarchy introduces the featured coffee before the order button.', 'Add `<p>Ethiopian honey process — notes of peach</p>` under the heading.'],
          ['Place the `.tag` order button inside the callout.', 'Action', 'Order pour-over', 'The button automatically tracks whatever `--accent` value is in scope.', 'Change `--accent` in `:root` and watch the button repaint without editing `.tag`.'],
          ['Close `.sign` to complete the token-powered callout.', 'Preview', 'A warm cream Roast of the week callout with an amber left stripe and matching amber Order pour-over button driven by CSS variables.', 'CSS custom properties scale effortlessly from a tiny callout to a full design system.', 'Duplicate `<section class="sign">` with an inline `style="--accent: #166534"` for a tea-themed twin card.'],
        ],
      },
    ],
  },
  {
    title: 'Motion, polish & accessibility',
    description: 'Add calm transitions, gentle keyframe motion and high-contrast labels so every visitor feels welcome.',
    lessons: [
      {
        title: 'Smooth button feedback with transitions',
        idea: 'An instant jump feels abrupt when a button responds to hover. Add a short `transition` so the Reserve table pill lifts gently by two pixels.',
        labels: ['Rest pill', '0.18s ease', 'Lifts 2px'],
        board: ['box Button', 'machine 0.18s', 'screen Lifts 2px'],
        steps: [
          'Declare `transition: transform 0.18s ease, background 0.18s ease` on `.pill` itself so both hovering in and hovering back out animate smoothly.',
          'On `.pill:hover`, apply `transform: translateY(-2px)` and brighten the fill slightly. Negative Y lifts the button upward without pushing any neighbours.',
          'Keep durations crisp—around `0.15s` to `0.2s`—so controls feel lively and responsive rather than sluggish.',
        ],
        code: `<style>
  .pill {
    background: #1e40af;
    color: #fff;
    border: none;
    padding: 10px 18px;
    border-radius: 99px;
    cursor: pointer;
    transition: transform 0.18s ease, background 0.18s ease;
  }
  .pill:hover { transform: translateY(-2px); background: #1d4ed8; }
</style>
<button class="pill" type="button">Reserve table</button>`,
        output: 'A rounded cobalt Reserve table pill button that glides upward 2px and brightens smoothly on hover.',
        task: 'Add `.pill:active { transform: translateY(0); }` below `:hover` so the pill presses back down under your click. Notice how natural the press feels.',
        question: 'Why do we put `transition` on `.pill` instead of only on `.pill:hover`?',
        choices: ['Transitions inside `:hover` are syntax errors', 'Putting `transition` on `.pill` animates smoothly both on hover-in and hover-out', 'Putting `transition` on `.pill` makes the button animate forever without hovering'],
        answer: 1,
        why: 'If `transition` lives only inside `:hover`, the button eases up on pointer enter yet snaps harshly back the instant the pointer leaves.',
        reading: [
          'Why animate `transform` instead of `margin-top`?',
          'Changing layout properties like `margin-top`, `top` or `width` forces the browser to recalculate positions for surrounding elements on every single frame—causing jitter and heavy CPU work. `transform` and `opacity` run on the GPU compositor layer, gliding at a silky 60+ frames per second without shifting a single neighbour by even one pixel.',
          'Avoid writing `transition: all 0.3s`. Transitioning `all` can accidentally animate unintended changes like font size, padding or dark-mode swaps. List the exact properties you intend to animate—like `transform` and `background`.',
          'How fast should a UI hover transition be?',
          'Small controls like buttons and links feel sharpest between `120ms` (`0.12s`) and `200ms` (`0.2s`). Anything past `400ms` starts feeling sticky when someone moves quickly across a menu.',
        ],
        experiment: [
          'translateY(-2px)',
          'scale(1.06)',
          'Swapping `translateY(-2px)` for `scale(1.06)` makes the pill grow gently outward from its center on hover instead of lifting upward.',
          'A cobalt Reserve table pill button that scales up slightly and brightens smoothly on hover.',
        ],
        notes: [
          ['Open `<style>` for the smoothly transitioning Reserve table button.', 'Style block', 'CSS rules start', 'Two small rules—base `transition` plus `:hover` `transform`—give a button tactile life.', 'Hover slowly on and off the button in the preview to watch both directions ease.'],
          ['Select the `.pill` button in its resting state.', 'Selector', '.pill', 'Declaring `transition` on the resting selector makes both enter and exit smooth.', 'Keep hover-only visual targets inside `.pill:hover` below.'],
          ['Set a deep cobalt `#1e40af` background.', 'Background', '#1e40af', 'Rich cobalt pairs clearly with pure white text for accessible contrast.', 'Try `#2c241e` with hover `#44372e` for a warm espresso variant.'],
          ['Set crisp white text inside the pill.', 'Text color', '#fff', 'White on `#1e40af` comfortably exceeds WCAG AA contrast.', 'Keep text contrast high in both the resting and hovered states.'],
          ['Clear the browser’s default button border.', 'Border', 'none', 'Removing default borders prevents mismatched outlines across operating systems.', 'Add `box-shadow: 0 4px 10px rgba(30, 64, 175, 0.25);` for subtle depth.'],
          ['Give the pill comfortable `10px 18px` padding.', 'Padding', '10px 18px', 'Wider horizontal padding gives rounded pills their balanced capsule proportions.', 'Try `12px 22px` for a slightly larger hero call to action.'],
          ['Round corners to `99px` for a full pill silhouette.', 'Corners', '99px', 'Any radius larger than half the button’s height produces smooth semicircular ends.', 'Change `99px` to `8px` for a classic rounded rectangle button.'],
          ['Set `cursor: pointer` to signal clickability.', 'Cursor', 'cursor: pointer', 'Combined with the hover lift, the pointer cursor reinforces that the pill is interactive.', 'Keep `cursor: pointer` on the resting rule so it never flickers.'],
          ['Animate only `transform` and `background` over `0.18s` with `ease`.', 'Transition', '0.18s ease', 'Naming exact properties avoids unwanted transitions on unrelated layout updates.', 'Try slowing `0.18s` to `0.6s` briefly to feel why shorter timings feel crisper.'],
          ['Close the base `.pill` rule.', 'Rule end', '}', 'Next define the target hover transform and color.', 'Remember that `transition` automatically watches for changes to those two properties.'],
          ['Lift the pill `2px` upward and brighten its blue fill on hover.', 'Hover target', 'translateY(-2px)', '`translateY(-2px)` moves the button visually without pushing anything below it.', 'Change `-2px` to `-4px` for a bolder lift, or add `box-shadow` for floating elevation.'],
          ['Close `<style>`.', 'Style end', '</style>', 'Next render the button in HTML.', 'Consider adding a `:focus-visible` rule too whenever you ship interactive controls.'],
          ['Render the Reserve table button.', 'Preview', 'A rounded cobalt Reserve table pill button that glides upward 2px and brightens smoothly on hover.', 'A real `<button type="button">` stays keyboard-accessible while enjoying smooth hover motion.', 'Add a second `.pill` beside it to prove `translateY` never jostles its neighbour.'],
        ],
      },
      {
        title: 'Animate gently with keyframes',
        idea: 'A tiny green beacon beside Café open can breathe softly to show the shop is live—while turning off motion for visitors who prefer stillness.',
        labels: ['Define steps', 'Loop gently', 'Respect motion'],
        board: ['loop 0% 50% 100%', 'test reduce?', 'screen Calm dot'],
        steps: [
          'Define `@keyframes pulse` with `0%, 100%` at `scale(1)` and `50%` at `scale(1.08)` so the circle expands and settles back seamlessly.',
          'Attach `animation: pulse 2s ease-in-out infinite` to `.dot` to play the gentle breathing loop continuously.',
          'Add `@media (prefers-reduced-motion: reduce)` with `animation: none` so visitors who turn off OS animations see a calm, steady green dot.',
        ],
        code: `<style>
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.08); }
  }
  .dot {
    display: inline-block;
    width: 10px; height: 10px;
    border-radius: 50%; background: #15803d;
    animation: pulse 2s ease-in-out infinite;
  }
  @media (prefers-reduced-motion: reduce) { .dot { animation: none; } }
</style>
<p><span class="dot"></span> Café open — freshly brewed</p>`,
        output: 'A Café open — freshly brewed status line with a gently pulsing green dot that stays still when reduced motion is preferred.',
        task: 'Add `opacity: 0.75;` inside the `50%` keyframe so the beacon softens slightly as it swells. Then try changing `infinite` to `3` so it pulses three times and rests.',
        question: 'Why should looping `@keyframes` animations pair with `@media (prefers-reduced-motion: reduce)`?',
        choices: ['Browsers refuse to run `@keyframes` without it', 'Some visitors experience discomfort or distraction from continuous motion and opt out in system settings', 'It makes the animation run twice as fast on phones'],
        answer: 1,
        why: 'People with vestibular sensitivities or focus preferences turn on Reduce Motion in their OS; honoring `prefers-reduced-motion: reduce` respects their comfort.',
        reading: [
          'When should you choose `@keyframes` over `transition`?',
          'Use `transition` when moving between two states triggered by the user—like rest to hover or closed to open. Use `@keyframes` and `animation` when motion needs multiple stops (`0%`, `50%`, `100%`) or runs on its own—like a subtle live-status beacon or a loading skeleton. Matching `0%` and `100%` at `scale(1)` prevents a jarring jump when each cycle repeats.',
          'Keep ambient animations tiny and calm. Large bouncing banners compete with what people are trying to read and drain battery on laptops and phones.',
          'Does `display: inline-block` matter on `<span class="dot">`?',
          'Yes! A plain inline `<span>` ignores `width`, `height` and CSS `transform`. Switching `.dot` to `inline-block` lets it keep flowing inside the sentence while accepting dimensions and `scale()`.',
        ],
        experiment: [
          'pulse 2s ease-in-out infinite',
          'pulse 0.8s ease-in-out infinite',
          'Shortening the cycle from `2s` to `0.8s` makes the green beacon pulse briskly, showing how duration shapes an animation’s mood.',
          'A Café open status line whose green dot pulses briskly every 0.8 seconds (and stays steady under reduced motion).',
        ],
        notes: [
          ['Open `<style>` to declare the keyframes, dot badge and reduced-motion safeguard.', 'Style block', 'CSS rules start', 'Keyframes define a reusable motion recipe that any selector can play with `animation`.', 'Notice how concise a complete, respectful animation is: just a dozen lines.'],
          ['Name a new keyframe timeline called `pulse`.', 'Keyframes', '@keyframes pulse', 'You can pick any clear name—`pulse`, `fade-in`, `float`—and reference it in `animation`.', 'Renaming `pulse` here requires updating `animation: pulse ...` below to match.'],
          ['Set the start (`0%`) and end (`100%`) frames to normal size `scale(1)`.', 'Start & end', 'scale(1)', 'Matching the first and last frames guarantees a seamless loop with zero snap.', 'Try starting at `scale(0.95)` for a slightly deeper inhale-exhale beat.'],
          ['At the halfway mark (`50%`), swell the dot gently to `scale(1.08)`.', 'Peak frame', 'scale(1.08)', 'An 8% scale change feels calm and subtle rather than loud or distracting.', 'Change `1.08` to `1.25` to see how quickly a larger scale starts demanding attention.'],
          ['Close the `@keyframes pulse` block.', 'Block end', '}', 'The timeline is ready, yet nothing moves until a selector applies `animation`.', 'Multiple elements can reuse the same `@keyframes pulse` at different speeds.'],
          ['Select the `.dot` status indicator.', 'Selector', '.dot', 'Putting the circle in CSS keeps the HTML uncluttered and easy to theme.', 'Add `margin-right: 4px;` inside `.dot` to give the text a touch more breathing room.'],
          ['Make `.dot` `inline-block` so it sits beside the text while accepting width, height and transforms.', 'Display', 'inline-block', 'Plain inline spans ignore `width`, `height` and `transform: scale()`.', 'Change `inline-block` to `inline` briefly and watch the green dot vanish.'],
          ['Size the beacon to a crisp `10px` square.', 'Size', '10px × 10px', 'Equal width and height turn into a perfect circle once rounded to `50%`.', 'Bump both values to `12px` for a slightly bolder status dot.'],
          ['Round the square into a circle and fill it with accessible forest green `#15803d`.', 'Circle', '50% · #15803d', '`border-radius: 50%` turns any equal-sided box into a clean circle.', 'Swap `#15803d` to `#b45309` if you want an amber “Closing soon” indicator.'],
          ['Play `pulse` over `2s` with `ease-in-out` timing on an infinite loop.', 'Animation', 'pulse 2s infinite', '`ease-in-out` slows gently at both ends of the cycle so the dot feels like breathing.', 'Replace `infinite` with `2` if you want the dot to pulse twice and settle calmly.'],
          ['Close the `.dot` rule.', 'Rule end', '}', 'Before finishing, add the accessibility rule for visitors who prefer less motion.', 'Treating reduced motion as part of the base pattern makes accessible animation automatic.'],
          ['Turn off the looping animation when the visitor’s system requests reduced motion.', 'Accessibility', 'prefers-reduced-motion', 'The green dot and text still communicate Café open clearly without needing motion.', 'Every looping CSS animation should include a `prefers-reduced-motion: reduce` fallback.'],
          ['Close `<style>`.', 'Style end', '</style>', 'Next render the status line with the pulsing dot.', 'Check that all braces inside `@keyframes` and `@media` are closed.'],
          ['Display the live café status paragraph with `<span class="dot">` beside the text.', 'Preview', 'A Café open — freshly brewed status line with a gently pulsing green dot that stays still when reduced motion is preferred.', 'Words always carry the core meaning; the dot and pulse reinforce it without replacing text.', 'Try adding `aria-hidden="true"` to `<span class="dot">` since the words already say Café open.'],
        ],
      },
      {
        title: 'Check contrast, focus rings and labels',
        idea: 'An `×` button looks obvious by sight, yet a screen reader only hears “times”. Pair strong contrast and focus rings with `aria-label`.',
        labels: ['High contrast', 'Focus ring', 'Clear label'],
        board: ['box × button', 'machine aria-label', 'check Accessible'],
        steps: [
          'Give `.card` dark `#182028` ink on `#fffef9` cream paper so body text stays razor-sharp in bright café sunlight and on dim screens alike.',
          'Give `.close:focus-visible` a `3px` cobalt outline with `outline-offset: 3px` so keyboard users see an unmistakable ring around the compact button.',
          'Add `aria-label="Dismiss daily special"` to the `×` button so screen readers announce its full purpose instead of reading a bare symbol.',
        ],
        code: `<style>
  .card { background: #fffef9; color: #182028; border: 2px solid #2c241e; border-radius: 10px; padding: 14px; max-width: 260px; }
  .close {
    background: #2c241e;
    color: #fffef9;
    border: none; border-radius: 6px;
    padding: 6px 10px; cursor: pointer;
  }
  .close:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 3px; }
</style>
<article class="card">
  <p><strong>Daily special:</strong> Spiced pear tart</p>
  <button class="close" type="button" aria-label="Dismiss daily special">×</button>
</article>`,
        output: 'A high-contrast cream Daily special card bordered in dark espresso with a crisp × dismiss button carrying an accessible aria-label and focus ring.',
        task: 'Replace the `×` button text with visible words `Dismiss` and remove `aria-label`. Notice that when visible text already names the action clearly, you do not need `aria-label` at all.',
        question: 'When is `aria-label` most useful on a `<button>`?',
        choices: ['On every button, even when visible text says Save', 'When a button only shows an icon or symbol like `×` and lacks descriptive visible text', 'To change the button’s hover tooltip color'],
        answer: 1,
        why: 'Visible text is already read aloud by screen readers. `aria-label` steps in when an icon-only control needs a clear spoken name.',
        reading: [
          'Three fast accessibility checks for every card you ship',
          'First, check contrast: normal body text needs at least a `4.5:1` contrast ratio against its background (WCAG AA), and `#182028` on `#fffef9` delivers over `15:1`. Second, press Tab through your page without touching the mouse: every interactive link, input and button should show a clear `:focus-visible` ring with `outline-offset` so it never blends into dark edges. Third, inspect icon-only controls: if a button displays only `×`, a magnifying glass or a bell, add a clear `aria-label` explaining what clicking it does.',
          'Be careful not to put `aria-label` with different wording on a button that already has visible text—`aria-label` overrides the visible label for screen readers and voice-control users, causing confusion if the two disagree.',
          'Why did we pair `outline` with `outline-offset: 3px` on the dark `.close` button?',
          'Without an offset, a dark blue ring hugs right against the dark espresso button border and is harder to spot. A `3px` gap lets the bright cream card shine between them, making focus impossible to miss.',
        ],
        experiment: [
          'color: #182028;',
          'color: #b8b2a6;',
          'Lowering the text ink to pale `#b8b2a6` washes out Spiced pear tart against the cream background, showing immediately why strong contrast matters.',
          'A cream Daily special card whose pale grey text is faint and hard to read against the light background.',
        ],
        notes: [
          ['Open `<style>` for the accessible café special card.', 'Style block', 'CSS rules start', 'Good accessibility is built right into color choices, focus outlines and HTML attributes.', 'Check both the visual preview and keyboard Tab focus as you edit.'],
          ['Style `.card` with `#182028` ink on `#fffef9` paper, a `2px` border and comfortable padding.', 'High contrast', '15:1 ink ratio', 'Dark charcoal ink on warm off-white far exceeds the 4.5:1 contrast baseline for body text.', 'Try `#b8b2a6` for `color` briefly to feel how exhausting low-contrast text is to read.'],
          ['Select the `.close` icon button.', 'Selector', '.close', 'Small icon buttons still deserve strong contrast, generous padding and crisp focus rings.', 'Keep `.close` as a real `<button>` so Enter and Space trigger it automatically.'],
          ['Fill the button with dark espresso `#2c241e`.', 'Button fill', '#2c241e', 'A solid button fill makes the dismiss control stand out clearly against the cream card.', 'Match the card’s border color so the whole card feels cohesive.'],
          ['Set warm-white `#fffef9` ink for the `×` glyph.', 'Icon color', '#fffef9', 'Light ink on dark espresso keeps the `×` crisp even on small screens.', 'High contrast matters for UI icons just as much as for paragraphs.'],
          ['Clear the default border and round corners to `6px`.', 'Shape', '6px radius', 'Clean geometry keeps the compact button looking tidy alongside the card’s `10px` corners.', 'Try `border-radius: 50%` with equal padding for a circular dismiss button.'],
          ['Add `6px 10px` padding and `cursor: pointer` so the button is easy to click and tap.', 'Hit target', '6px 10px · pointer', 'Tiny unpadded `×` buttons are frustrating on touchscreens and for anyone with shaky hands.', 'Increase padding to `8px 12px` for an even friendlier tap target.'],
          ['Close the resting `.close` rule.', 'Rule end', '}', 'Next add the keyboard focus indicator.', 'Always verify how a compact icon button looks when focused by Tab.'],
          ['Draw a `3px` blue focus ring offset `3px` outside `.close` on keyboard focus.', 'Focus ring', '3px + 3px offset', '`outline-offset: 3px` opens a cream halo between the dark button and blue ring for crisp visibility.', 'Click the preview and press Tab to see the offset blue ring light up around `×`.'],
          ['Close `<style>`.', 'Style end', '</style>', 'Next write the semantic card and accessible dismiss button.', 'Notice how CSS handles visual clarity while HTML attributes handle spoken meaning.'],
          ['Open the self-contained `<article class="card">`.', 'Card', '<article class="card">', 'Semantic `<article>` markup tells assistive tools this notice is an independent card.', 'Add a second card below to test tabbing cleanly from one dismiss button to the next.'],
          ['Show today’s café special inside a clear paragraph with `<strong>` emphasis.', 'Notice', 'Spiced pear tart', 'Plain, high-contrast typography ensures everyone reads the special effortlessly.', 'Swap `Spiced pear tart` for your favourite bake.'],
          ['Render the `×` button with `aria-label="Dismiss daily special"` for screen readers.', 'Accessible name', 'aria-label', 'Sighted visitors see `×`, while screen-reader visitors hear “Dismiss daily special, button”.', 'If you change `×` to visible text `Dismiss`, you can drop `aria-label` altogether.'],
          ['Close the `<article>` card to finish the accessible notice.', 'Preview', 'A high-contrast cream Daily special card bordered in dark espresso with a crisp × dismiss button carrying an accessible aria-label and focus ring.', 'Combining strong contrast, visible focus rings and clear labels welcomes every visitor to your site.', 'Try tabbing across the preview with only your keyboard—can you spot the active control instantly?'],
        ],
      },
    ],
  },
]
