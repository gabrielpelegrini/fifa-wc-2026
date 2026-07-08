## 2024-07-08 - Accessible Hidden Text for Small Screens
**Learning:** Tailwind classes like `hidden sm:inline` hide elements using `display: none` on small screens, which entirely removes them from the accessibility tree, leaving icon-only buttons unlabelled for screen readers.
**Action:** When hiding button text on small screens, apply an `aria-label` to the button element to preserve accessibility, and use `aria-hidden="true"` on the accompanying decorative icon to avoid duplicate announcements on larger screens where the text is visible.
