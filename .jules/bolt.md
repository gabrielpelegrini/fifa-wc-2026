## 2024-07-02 - Zustand re-render bottleneck
**Learning:** Components are calling `useWorldCupStore()` without selectors (e.g. `const { a, b } = useWorldCupStore();`), which causes the component to re-render whenever *any* state in the store changes. In an app with a live polling interval (updating `lastPollTime` or `liveMatches`), this triggers massive unnecessary re-renders across heavy components like `GroupTables` and `Calendar`.
**Action:** Always use granular selectors `useWorldCupStore(state => state.X)` or `useShallow` from `zustand/react/shallow` when subscribing to a Zustand store, especially one with frequently updating data.

## 2024-07-03 - Hook decoupling for performance
**Learning:** Subscribing to rapidly changing global state (like `lastPollTime`) directly inside a custom hook (like `useLiveScores`) forces any component that calls the hook to re-render whenever the state changes. If the hook is used globally (e.g. in `src/app/page.tsx`), this causes the entire application tree to re-render.
**Action:** Decouple behavior hooks from state subscription. The hook should perform the actions, and only the specific components that need to display the state should subscribe to it via `useShallow`.
