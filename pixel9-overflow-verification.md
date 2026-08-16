# Pixel 9 Homepage Overflow Verification

**Checked:** August 16, 2026

| Check | Result |
|---|---|
| Reported state | The supplied Pixel 9 screenshot showed the homepage horizontally wider than the visible screen, with left-side content clipped and blank space to the right. |
| Likely layout risk | The homepage used a duplicated `max-content` organization marquee with browser-sensitive clipping, while global page roots did not explicitly constrain width or horizontal overflow. |
| Repair | The document viewport now honors the device width and safe area without disabling pinch zoom. The page root, containers, main content, hero, and marquee viewport have explicit width constraints; the marquee is enclosed in a true overflow-hidden viewport. |
| Pixel 9 regression | A real-touchscreen browser test checks both the 390px and Pixel 9 412×915px viewports, requiring document and root widths not to exceed the viewport while retaining delayed, scroll, resize, repeated hamburger taps, and guided-start navigation. |
| Visual result | The 412×915 homepage renders full-width hero imagery and text with no blank right-hand canvas, and the hamburger remains visible and reachable. |

This repair does not alter desktop hierarchy or introduce automatic behavior.
