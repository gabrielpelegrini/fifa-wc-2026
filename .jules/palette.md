## 2024-05-18 - Hidden Text in Responsive Buttons Causes Missing Labels on Mobile
**Learning:** Using Tailwind's `hidden sm:inline` to responsively hide text inside buttons completely removes the text from the accessibility tree on small screens (acting as `display: none`). This turns them into unlabeled icon-only buttons for screen reader users on mobile devices.
**Action:** When creating responsive buttons where the label text is hidden on small viewports, always provide an explicit `aria-label` on the parent button element and apply `aria-hidden="true"` to the inner decorative icons.
