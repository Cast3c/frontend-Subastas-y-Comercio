import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import TaskList from "../components/TaskList";
import UserList from "../components/UserList";

const Home = () => {
  const { user, hasRole, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("tasks");

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-slate-700 flex items-center justify-center">
              <span className="text-white text-sm font-bold">TM</span>
            </div>
            <span className="text-slate-800 font-semibold text-lg">
              Task Manager
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-slate-700">{user.name}</p>
              <p className="text-xs text-slate-400">{user.email}</p>
            </div>
            <span className="text-xs font-medium px-2 py-1 rounded-full bg-slate-100 text-slate-600 uppercase tracking-wide">
              {user.role}
            </span>
            <button
              onClick={logout}
              className="text-sm px-4 py-2 rounded-md border border-slate-300 text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="max-w-5xl mx-auto px-6 py-8">

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("tasks")}
            className={`px-5 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
              activeTab === "tasks"
                ? "border-slate-700 text-slate-800"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            Mis tareas
          </button>

          {hasRole("admin") && (
            <button
              onClick={() => setActiveTab("users")}
              className={`px-5 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
                activeTab === "users"
                  ? "border-slate-700 text-slate-800"
                  : "border-transparent text-slate-500 hover:text-slate-700"
              }`}
            >
              Usuarios
            </button>
          )}
        </div>

        {/* Panel activo */}
        {activeTab === "tasks" && (
          <TaskList canCreate={true} canEdit={true} canDelete={true} />
        )}

        {activeTab === "users" && hasRole("admin") && (
          <UserList
            canCreate={hasRole("admin")}
            canEdit={hasRole("admin")}
            canDelete={hasRole("admin")}
          />
        )}
      </main>
    </div>
  );
};

export default Home;