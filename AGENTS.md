<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Partner logo widths (2026-11-19)
- Size partner logos through Tailwind classes; avoid dynamic width/height props and CSS-variable widths.

## Partner logo grid drag (2026-11-19)
- Keep the Swiper in its default snap mode; do not enable FreeMode.

## Partner logo grid slider (2026-11-30)
- PartnerLogoGrid slider in the relationships section (how-we-work) loops seamlessly (`loop={true}`) and auto-slides (`Autoplay` module) by grouping cards into fixed vertical columns (1/2/3 rows per breakpoint) rather than Swiper's `Grid` module, preventing DOM reordering/row shuffling during swipe loops.

## Framework steps slider (2026-11-30)
- FrameworkSteps in methodology section (how-we-work) uses Swiper slider instead of a static grid, responsive across mobile, tablet, and desktop (4 slides).

## Timeline slider under 1024px (2026-11-30)
- ScrollTrigger pinning and scrub in TimelineSlider is restricted to `>= 1024px`. Below 1024px, the slider uses native horizontal scroll (`overflow-x-auto`) and in-view autoplay with pause on touch/hover, avoiding pin-spacer padding growth.

## Hero scroll buttons (2026-11-30)
- The arrow down button in all hero components points to the next section's anchor ID (`#<next-section>`) so clicking it scrolls smoothly down the current page rather than routing away.

## InsightSlider / useScrubTrack under 1024px (2026-11-30)
- `useScrubTrack` defaults `lgUp = true`, restricting ScrollTrigger pinning and scrub to `>= 1024px`. Below 1024px, card rows (InsightSlider and AwardSlider) use native horizontal touch scrolling (`overflow-x-auto`) without hijacking vertical scroll or creating pin-spacer padding.

## Contact locations slider (2026-12-01)
- Contact `Locations` section renders offices in a responsive `LocationsSlider` Swiper (`slidesPerView: 1` on mobile, `2` from `sm:` upward) with prev/next and dot controls shown when `snapGrid.length > 1`.

## Why Purpose diagram lines (2026-12-01)
- In `why-purpose/importance.jsx`, connector lines and dots are rendered dynamically per active corner position (`top_left`, `top_right`, `bottom_left`, `bottom_right`) rather than a static 4-line SVG, so disabled or missing positions show no stray line or dot.

## Corporate Statements slider (2026-12-01)
- In `why-purpose/distinctions-slider.jsx`, `Reveal` wraps the outer carousel container (`once`) rather than individual Embla `<li>` slides so `loop: true` wrap-around transforms never conflict with `[data-reveal]` transitions.
