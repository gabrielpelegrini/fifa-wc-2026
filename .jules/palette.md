
## $(date +%Y-%m-%d) - Hidden Text in Accessibility Tree with Tailwind
**Learning:** Tailwind's `hidden sm:inline` removes text entirely from the accessibility tree (`display: none`) on small screens, causing buttons or interactive elements to become unlabelled for screen readers if they only contain an icon and this hidden text.
**Action:** Always verify if interactive elements rely on conditionally hidden text for labeling. If so, provide an explicit `aria-label` to the interactive element, and consider adding `aria-hidden="true"` to any accompanying purely decorative icons.
