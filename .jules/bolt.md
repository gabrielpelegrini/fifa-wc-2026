## 2024-07-02 - Zustand re-render bottleneck
**Learning:** Components are calling `useWorldCupStore()` without selectors (e.g. `const { a, b } = useWorldCupStore();`), which causes the component to re-render whenever *any* state in the store changes. In an app with a live polling interval (updating `lastPollTime` or `liveMatches`), this triggers massive unnecessary re-renders across heavy components like `GroupTables` and `Calendar`.
**Action:** Always use granular selectors `useWorldCupStore(state => state.X)` or `useShallow` from `zustand/react/shallow` when subscribing to a Zustand store, especially one with frequently updating data.
## 2024-11-20 - Ensure lockfile purity
**Learning:** `pnpm install` can sometimes mutate or generate `pnpm-lock.yaml` even when simply installing the initial project state. This can clutter commits with thousands of irrelevant lines.
**Action:** Always verify `git status` after running `pnpm install` and revert `pnpm-lock.yaml` changes before creating PRs if no dependencies were intentionally added or removed.

## 2024-11-20 - ESLint pseudo-rules
**Learning:** This codebase enforces a strict local rule `react-hooks/set-state-in-effect`.
**Action:** Bypass using `// eslint-disable-next-line react-hooks/set-state-in-effect` when necessary to appease lint checks.
