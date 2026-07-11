
## 2024-07-11 - Hidden Tailwind Classes Remove Elements From Accessibility Tree
**Learning:** Using Tailwind utility classes like `hidden sm:inline` to hide text on mobile removes the element from the accessibility tree (equivalent to `display: none`). For icon-only buttons that rely on text at larger breakpoints, this effectively renders the button inaccessible to screen readers on mobile devices unless an explicit `aria-label` is provided.
**Action:** When responsively hiding text inside interactive elements, always ensure a fallback `aria-label` is present on the parent element to maintain accessibility across all screen sizes.
