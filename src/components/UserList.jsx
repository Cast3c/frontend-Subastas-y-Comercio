import { useState } from "react";
import useUsers from "../hooks/useUsers";

// Formulario de creación 
const UserForm = ({ onSubmit, onCancel }) => {
  const [name, setName]         = useState("");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole]         = useState("user");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) return;
    onSubmit({ name, email, password, role });
    setName("");
    setEmail("");
    setPassword("");
    setRole("user");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-gray-200 rounded-lg p-5 mb-6 shadow-sm"
    >
      <h3 className="text-sm font-semibold text-slate-700 mb-4 uppercase tracking-wide">
        Nuevo usuario
      </h3>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Nombre <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            placeholder="Nombre completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-300 text-slate-700 placeholder-slate-300"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Email <span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            placeholder="correo@ejemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-300 text-slate-700 placeholder-slate-300"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Contraseña <span className="text-red-400">*</span>
          </label>
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-300 text-slate-700 placeholder-slate-300"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Rol
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-300 text-slate-700 bg-white"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>

      <div className="flex gap-2 justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm rounded-md border border-gray-200 text-slate-600 hover:bg-gray-50 transition-colors"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm rounded-md bg-slate-700 text-white hover:bg-slate-800 transition-colors"
        >
          Guardar
        </button>
      </div>
    </form>
  );
};

// Fila de usuario 
const UserRow = ({ user, canEdit, canDelete, onUpdate, onDelete }) => {
  const [editing, setEditing] = useState(false);
  const [role, setRole]       = useState(user.role);

  const handleUpdate = (e) => {
    e.preventDefault();
    onUpdate(user.id, { role });
    setEditing(false);
  };

  // Colores por rol
  const roleBadge = {
    admin: "bg-slate-700 text-white",
    user:  "bg-slate-100 text-slate-600",
  };

  if (editing) {
    return (
      <li className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
        <form onSubmit={handleUpdate}>
          <div className="flex items-center gap-4 mb-3">
            {/* Avatar */}
            <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
              <span className="text-slate-600 text-sm font-medium">
                {user.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-800">{user.name}</p>
              <p className="text-xs text-slate-400">{user.email}</p>
            </div>
          </div>

          <div className="mb-3">
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Rol
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-300 text-slate-700 bg-white"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="px-3 py-1.5 text-xs rounded-md border border-gray-200 text-slate-600 hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-3 py-1.5 text-xs rounded-md bg-slate-700 text-white hover:bg-slate-800 transition-colors"
            >
              Guardar
            </button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {/* Avatar con inicial */}
        <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
          <span className="text-slate-600 text-sm font-medium">
            {user.name?.charAt(0).toUpperCase()}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-800 truncate">{user.name}</p>
          <p className="text-xs text-slate-400 truncate">{user.email}</p>
        </div>
        {/* Badge de rol */}
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full shrink-0 ${roleBadge[user.role] || roleBadge.user}`}>
          {user.role}
        </span>
      </div>

      <div className="flex gap-2 shrink-0">
        {canEdit && (
          <button
            onClick={() => setEditing(true)}
            className="px-3 py-1.5 text-xs rounded-md border border-gray-200 text-slate-600 hover:bg-gray-50 transition-colors"
          >
            Editar
          </button>
        )}
        {canDelete && (
          <button
            onClick={() => onDelete(user.id)}
            className="px-3 py-1.5 text-xs rounded-md border border-red-200 text-red-500 hover:bg-red-50 transition-colors"
          >
            Eliminar
          </button>
        )}
      </div>
    </li>
  );
};

// Componente principal 
const UserList = ({ canCreate, canEdit, canDelete }) => {
  const { users, loading, error, createUser, updateUser, deleteUser } = useUsers();
  const [showForm, setShowForm] = useState(false);

  const handleCreate = async (userData) => {
    const result = await createUser(userData);
    if (result.success) setShowForm(false);
  };

  if (loading) return (
    <div className="flex items-center justify-center py-12 text-slate-400 text-sm">
      Cargando usuarios...
    </div>
  );

  if (error) return (
    <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3">
      {error}
    </div>
  );

  return (
    <div>
      {/* Header de sección */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-slate-700">
          Usuarios
          <span className="ml-2 text-xs font-normal text-slate-400">
            ({users.length})
          </span>
        </h2>
        {canCreate && !showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="px-4 py-2 text-sm rounded-md bg-slate-700 text-white hover:bg-slate-800 transition-colors"
          >
            + Nuevo usuario
          </button>
        )}
      </div>

      {/* Formulario */}
      {showForm && (
        <UserForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}

      {/* Lista */}
      {users.length === 0 ? (
        <div className="text-center py-12 text-slate-400 text-sm border border-dashed border-gray-200 rounded-lg">
          No hay usuarios registrados.
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {users.map((u) => (
            <UserRow
              key={u.id}
              user={u}
              canEdit={canEdit}
              canDelete={canDelete}
              onUpdate={updateUser}
              onDelete={deleteUser}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserList;