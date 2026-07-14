## 2026-07-14 - Responsive Text and Accessibility
**Learning:** When using Tailwind classes to conditionally hide text on small screens (e.g., `hidden sm:inline`), that text is removed from the accessibility tree, leaving icon-buttons without an accessible name.
**Action:** Always provide an explicit `aria-label` for buttons that rely on responsive hiding for their visible text, and ensure decorative icons explicitly use `aria-hidden="true"`.
