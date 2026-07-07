## 2024-07-02 - Zustand re-render bottleneck
**Learning:** Components are calling `useWorldCupStore()` without selectors (e.g. `const { a, b } = useWorldCupStore();`), which causes the component to re-render whenever *any* state in the store changes. In an app with a live polling interval (updating `lastPollTime` or `liveMatches`), this triggers massive unnecessary re-renders across heavy components like `GroupTables` and `Calendar`.
**Action:** Always use granular selectors `useWorldCupStore(state => state.X)` or `useShallow` from `zustand/react/shallow` when subscribing to a Zustand store, especially one with frequently updating data.
## 2025-02-27 - Preventing Global Re-renders via Hook Refactoring
**Learning:** Initializing generic behavior hooks (like polling logic) in top-level components can inadvertently trigger global re-renders if the hook subscribes directly to rapidly updating state (e.g., timestamps).
**Action:** Decouple global behavior logic from UI subscriptions. Use `store.getState()` inside callbacks for logic, and have specific UI components subscribe directly to the precise state they render using `useShallow`.
