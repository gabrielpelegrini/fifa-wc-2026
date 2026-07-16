## 2024-07-02 - Zustand re-render bottleneck
**Learning:** Components are calling `useWorldCupStore()` without selectors (e.g. `const { a, b } = useWorldCupStore();`), which causes the component to re-render whenever *any* state in the store changes. In an app with a live polling interval (updating `lastPollTime` or `liveMatches`), this triggers massive unnecessary re-renders across heavy components like `GroupTables` and `Calendar`.
**Action:** Always use granular selectors `useWorldCupStore(state => state.X)` or `useShallow` from `zustand/react/shallow` when subscribing to a Zustand store, especially one with frequently updating data.
## 2023-11-20 - Global Hook Re-renders
**Learning:** Custom hooks (like `useLiveScores`) that are called in root components (`app/page.tsx`) but subscribe to frequently changing global store properties (like `lastPollTime`) will cause the entire app tree to re-render unnecessarily on every update.
**Action:** Decouple Zustand state selection from behavior hooks. Hooks used for initialization should only return functions, while child components should fetch the necessary state directly using `useShallow`.
