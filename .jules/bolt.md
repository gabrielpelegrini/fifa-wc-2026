## 2024-07-02 - Zustand re-render bottleneck
**Learning:** Components are calling `useWorldCupStore()` without selectors (e.g. `const { a, b } = useWorldCupStore();`), which causes the component to re-render whenever *any* state in the store changes. In an app with a live polling interval (updating `lastPollTime` or `liveMatches`), this triggers massive unnecessary re-renders across heavy components like `GroupTables` and `Calendar`.
**Action:** Always use granular selectors `useWorldCupStore(state => state.X)` or `useShallow` from `zustand/react/shallow` when subscribing to a Zustand store, especially one with frequently updating data.

## 2024-07-09 - Avoid Zustand subscriptions in utility hooks used at top level
**Learning:** Top-level components (like `Home` in `src/app/page.tsx`) often call utility hooks (like `useLiveScores`) to initialize continuous behavior (e.g., polling). If that hook subscribes to fast-updating global state (e.g., `lastPollTime`), it causes the top-level component—and potentially the entire app tree—to re-render on every poll, severely degrading performance.
**Action:** Decouple behavior from state subscriptions. In utility hooks, use `store.getState()` within callbacks to dispatch actions or read state without subscribing. Have specific child components (e.g., `LiveTab`) subscribe to the state they need directly using `useShallow`.
