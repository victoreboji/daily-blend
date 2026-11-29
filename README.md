# Daily Blend

## Project background

Daily Blend grew from a freeCodeCamp nutrition label exercise that introduced me to using Flexbox, typography, and spacing to organize detailed information.

That exercise inspired me to develop the idea into a complete product landing page for a fictional protein powder brand. I wanted to apply those lessons in a larger project and practice combining CSS fundamentals into a cohesive, polished design.

The project focuses on responsive layouts, Flexbox, CSS Grid, the box model, typography, positioning, custom properties, and accessibility. I am building it progressively with guided support, testing the layout and documenting my decisions as I learn.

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
