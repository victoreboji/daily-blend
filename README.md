# Daily Blend

[View live demo](https://victoreboji.github.io/daily-blend/) · [View source](https://github.com/victoreboji/daily-blend)

## Project status

A fictional protein powder landing page with product information, a nutrition table, benefit cards, ingredient cards, and a styled FAQ. It does not accept orders or payments.

The `script.js` file is linked to the page and contains console-based JavaScript practice. These exercises do not yet change the displayed product information; the script will evolve as interactive features are added. The live demo serves the latest published version of `main`; local changes appear after they are committed and pushed.

## Features

- Responsive product and nutrition layouts built with CSS Grid.
- Wrapping header navigation and three ingredient cards that stack on narrow screens.
- Semantic nutrition table with a caption and row/column headers.
- Lazy-loaded ingredient images and descriptive alternative text.
- Three expandable FAQ answers using native `details` and `summary`, without JavaScript.
- FAQ navigation destination and visible keyboard focus on links and questions.
- Shared palette through CSS custom properties.

## Project background

Daily Blend grew from a freeCodeCamp nutrition label exercise that introduced me to using Flexbox, typography, and spacing to organize detailed information.

That exercise inspired me to develop the idea into a complete product landing page for a fictional protein powder brand. I wanted to apply those lessons in a larger project and practice combining CSS fundamentals into a cohesive, polished design.

The project focuses on responsive layouts, Flexbox, CSS Grid, the box model, typography, positioning, custom properties, and accessibility. I am building it progressively with AI-assisted coaching and implementation support, testing the layout and documenting my decisions as I learn.

My goal is to develop the ability to build, explain, and maintain responsive interfaces, with this repository showing how that understanding grows through practical work.

## Layout and styling decisions

The page is in progress. These decisions describe the current implementation.

- The `.product-info` wrapper groups the product heading, description, price, and link into one grid item. The image is the other direct child of the product section. This lets the text move together when the layout changes.
- The product section starts with a single-column Grid layout. At a viewport width of 768px and above, `grid-template-columns: 1fr 1fr` creates two columns that share the available space after the gap. The layout was checked by resizing the browser.
- Flexbox aligns the brand and navigation in the header. Wrapping lets these items flow onto additional lines when space is limited.
- The heading uses `clamp(2.5rem, 5vw, 4rem)` to scale between minimum and maximum sizes. The description uses a `50ch` maximum width to limit line length.
- Shared colors are defined as custom properties in `:root`, making palette changes easier to manage across the page.
- Global `border-box` sizing includes padding and borders within specified dimensions. A centered, width-limited main container, internal padding, and Grid gaps control the page spacing. The product image combines a flexible width with a maximum width and automatic height to preserve its proportions.
- Links have a visible `:focus-visible` outline for keyboard navigation. The navigation is labeled, the product section is associated with its heading, and the product image has descriptive alternative text.

## Targeted styling and specificity

The general `.product-info p` rule sets shared paragraph styles, including zero margins and a font size of `1.125rem`. The price is also a paragraph, so that rule applies to it.

A `.product-price` selector alone has a specificity of `(0, 1, 0)`. The general `.product-info p` selector has a specificity of `(0, 1, 1)`, so it would win for conflicting declarations such as font size and top margin, even if `.product-price` appeared later in the stylesheet.

The targeted `.product-info .product-price` selector has a specificity of `(0, 2, 0)`. It overrides those shared declarations within the same cascade layer, giving the price its larger font size and top spacing while retaining the other paragraph styles. This keeps the exception scoped to the product information area and avoids needing `!important`.

The supporting text inside the price uses `.product-price span` to set a smaller font size, regular weight, and block display. This puts it on a separate line on the current layout.

## FAQ implementation

The FAQ explains that the product is fictional, lists its ingredients, and clarifies that purchases are unavailable. The `id="faq"` destination matches the header link, and `aria-labelledby="faq-title"` associates the section with its heading.

The cream panel, rounded corners, question spacing, and dividing borders match the existing design. A `summary:focus-visible` outline identifies the selected question during keyboard navigation. CSS rules follow the page sections, with responsive overrides grouped in the media query at the end of the stylesheet.

## JavaScript practice

[`script.js`](script.js) records exercises using the product as practice data:

- Arrays: indexes, length, updating elements, adding/removing elements, searching, joining, slicing, destructuring, rest, and spread.
- Objects: dot/bracket notation, dynamic property access, updates, additions, deletion, and `Object.hasOwn()`.
- Nested objects and arrays, renamed destructuring, and the difference between a stored primitive value and a later property update.
- Shallow copies with spread and a separate copy of the nested nutrition object.
- Optional chaining for supplier data, plus JSON serialization and parsing.
- Object methods using `this` and return values, with burger/shake order exercises.

Practice values may differ from the fictional product data shown in HTML. These exercises currently produce console output rather than interactive website features.

## Manual checks

- **December 2, 2026:** the learner reported a successful visual check at 320px. Screenshots at 375px, 768px, and 1440px were reviewed for readable text, fitting images/cards, and visible clipping or overlap.
- **December 2, 2026:** enlarged-page screenshots were reviewed, and the learner confirmed completion of the 200% Chrome zoom check.
- **December 5, 2026:** the learner confirmed that the FAQ header link reaches the section, Tab reaches questions with visible focus, and Enter/Space toggles answers.

These are manual Chrome checks, not an automated accessibility audit. The viewport/zoom screenshots predate the FAQ addition; repeat those checks with the FAQ expanded. Other browsers, physical devices, and screen-reader testing remain pending.

## View locally

Open this folder in VS Code, then right-click `index.html` and choose **Open with Live Server**. No build step or dependency installation is needed. Open Chrome’s Console with **Command + Option + J** to inspect the current JavaScript output. Save `script.js` and refresh the page to run it again.

## Project structure

```text
daily blend/
├── index.html
├── styles.css
├── script.js
├── README.md
└── img/
```

## Assets and assistance

This learning project uses AI-generated product and ingredient imagery and AI assistance for coaching, implementation support, and debugging. Product details, prices, and nutrition figures are fictional demo content.

## Next steps

- Repeat narrow-width and zoom checks with FAQ answers expanded.
- Continue JavaScript practice before connecting data and events to the interface.
- Extend testing to additional browsers, physical devices, and assistive technology.
