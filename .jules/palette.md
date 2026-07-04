## 2024-05-24 - Hidden Text Accessibility Trap
**Learning:** Using Tailwind's `hidden sm:inline` on button text removes the text from the accessibility tree entirely on mobile devices (`display: none`), leaving icon buttons effectively unlabelled for screen reader users on small screens if no `aria-label` is provided.
**Action:** Always provide an `aria-label` on buttons when their visible text is hidden responsively, and add `aria-hidden="true"` to their accompanying icons to ensure proper screen reader pronunciation.
