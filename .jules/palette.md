## 2024-07-05 - ARIA Labels for Responsive Utility Classes
**Learning:** Using Tailwind classes like `hidden sm:inline` removes the element from the accessibility tree on small screens (`display: none`), which can silently transform a text button into an inaccessible icon-only button for mobile screen reader users.
**Action:** Always add an `aria-label` to interactive elements when their visible text is hidden responsively, and apply `aria-hidden="true"` to any accompanying decorative icons to prevent redundant or confusing readouts.
