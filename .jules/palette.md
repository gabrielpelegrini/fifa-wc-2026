## 2024-07-12 - Fallback Accessible Names for Responsive Text
**Learning:** Using `hidden sm:inline` on button text completely removes the text from the accessibility tree on small viewports (`display: none`). Screen reader users on mobile will encounter unlabeled "ghost" buttons if the icon is the only remaining content and lacks proper labeling.
**Action:** Always add an explicit `aria-label` to the `<button>` and `aria-hidden="true"` to the decorative `<Icon>` when building responsive buttons that hide their text on smaller screens.
