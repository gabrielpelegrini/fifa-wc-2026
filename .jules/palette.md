## 2024-06-25 - Calendar Navigation Accessibility
**Learning:** Found that calendar navigation buttons with icons and `hidden sm:inline` text lack context for screen readers on mobile devices since the text is completely removed from the accessibility tree.
**Action:** Always add `aria-label` to buttons where the descriptive text is conditionally hidden using responsive classes like `hidden sm:inline`.
