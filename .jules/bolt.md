## 2024-07-02 - Zustand re-render bottleneck
**Learning:** Components are calling `useWorldCupStore()` without selectors (e.g. `const { a, b } = useWorldCupStore();`), which causes the component to re-render whenever *any* state in the store changes. In an app with a live polling interval (updating `lastPollTime` or `liveMatches`), this triggers massive unnecessary re-renders across heavy components like `GroupTables` and `Calendar`.
**Action:** Always use granular selectors `useWorldCupStore(state => state.X)` or `useShallow` from `zustand/react/shallow` when subscribing to a Zustand store, especially one with frequently updating data.
## 2024-11-20 - Decoupling Behavior Hooks from Zustand State
**Learning:** Returning rapidly updating Zustand state (like `lastPollTime`) from a behavior hook (`useLiveScores`) causes any component that mounts the hook (like the root `Home` component) to re-render constantly, even if it doesn't use those values.
**Action:** Decouple Zustand state from behavior hooks. Hooks should only return actions/callbacks. Components that need specific state should subscribe directly to the store using `useShallow`.
