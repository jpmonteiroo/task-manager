import { DependenciesContext } from "./DependenciesContext";

export function DependenciesProvider({ dependencies, children }) {
  return (
    <DependenciesContext.Provider value={dependencies}>
      {children}
    </DependenciesContext.Provider>
  );
}
