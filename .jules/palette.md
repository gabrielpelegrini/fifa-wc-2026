## 2024-07-09 - Accessible Responsively Hidden Text
**Learning:** Using Tailwind's `hidden sm:inline` removes text from the accessibility tree entirely on mobile (`display: none`). Screen readers won't announce the text.
**Action:** When hiding text responsibly inside interactive elements (like buttons), add an `aria-label` to the parent element (or use `sr-only` text) and set `aria-hidden="true"` on accompanying decorative icons.
