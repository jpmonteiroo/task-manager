import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Navbar } from "./app/Navbar";
import { ProtectedRoute } from "./app/ProtectedRoute";
import { LoginPage } from "./features/auth/pages/LoginPage";
import { RegisterPage } from "./features/auth/pages/RegisterPage";
import { ProjectDetailsPage } from "./features/projects/pages/ProjectDetailsPage";
import { ProjectsPage } from "./features/projects/pages/ProjectsPage";
import { TaskDetailsPage } from "./features/tasks/pages/TaskDetailsPage";

export function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/projects" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectDetailsPage />} />
          <Route path="/tasks/:id" element={<TaskDetailsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
