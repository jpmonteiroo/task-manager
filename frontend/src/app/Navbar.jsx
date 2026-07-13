import { useAuth } from "../features/auth/context/useAuth";
import { Link } from "react-router-dom";

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to={user ? "/projects" : "/login"} className="text-xl font-bold text-indigo-600">
          Tech Tasks
        </Link>
        {user && (
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600">{user.name}</span>
            <button onClick={logout} className="text-sm font-medium text-red-600">
              Sair
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
