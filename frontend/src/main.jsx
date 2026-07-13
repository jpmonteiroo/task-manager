import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { App } from "./App";
import { dependencies } from "./app/dependencies";
import { AuthProvider } from "./features/auth/context/AuthProvider";
import { DependenciesProvider } from "./shared/dependencies/DependenciesProvider";
import "./index.css";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <DependenciesProvider dependencies={dependencies}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </DependenciesProvider>
    </QueryClientProvider>
  </React.StrictMode>
);
