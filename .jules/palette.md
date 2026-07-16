
## 2026-07-16 - Responsive Button Text Accessibility
**Learning:** In Tailwind, using `hidden sm:inline` to hide text labels on small screens effectively removes them from the accessibility tree, rendering buttons with icons essentially unlabelled for screen readers on mobile devices.
**Action:** When hiding text responsively inside an interactive element, always ensure the element has a descriptive `aria-label` (or uses `sr-only`) and add `aria-hidden="true"` to any decorative icons.
