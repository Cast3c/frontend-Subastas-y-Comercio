import { useState } from "react";
import useTasks from "../hooks/useTasks";

// Formulario de creación 
const TaskForm = ({ onSubmit, onCancel }) => {
  const [title, setTitle]             = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title, description });
    setTitle("");
    setDescription("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-gray-200 rounded-lg p-5 mb-6 shadow-sm"
    >
      <h3 className="text-sm font-semibold text-slate-700 mb-4 uppercase tracking-wide">
        Nueva tarea
      </h3>

      <div className="mb-3">
        <label className="block text-xs font-medium text-slate-600 mb-1">
          Título <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          placeholder="Título de la tarea"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-300 text-slate-700 placeholder-slate-300"
        />
      </div>

      <div className="mb-4">
        <label className="block text-xs font-medium text-slate-600 mb-1">
          Descripción
        </label>
        <textarea
          placeholder="Descripción de la tarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-300 text-slate-700 placeholder-slate-300 resize-none"
        />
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

// Fila de tarea 
const TaskRow = ({ task, canEdit, canDelete, onUpdate, onDelete }) => {
  const [editing, setEditing]         = useState(false);
  const [title, setTitle]             = useState(task.title);
  const [description, setDescription] = useState(task.description);

  const handleUpdate = (e) => {
    e.preventDefault();
    onUpdate(task.id, { title, description });
    setEditing(false);
  };

  if (editing) {
    return (
      <li className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
        <form onSubmit={handleUpdate}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-300 text-slate-700 mb-2"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-300 text-slate-700 resize-none mb-3"
          />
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
    <li className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm flex items-start justify-between gap-4">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-800 truncate">{task.title}</p>
        {task.description && (
          <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">{task.description}</p>
        )}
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
            onClick={() => onDelete(task.id)}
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
const TaskList = ({ canCreate, canEdit, canDelete }) => {
  const { tasks, loading, error, createTask, updateTask, deleteTask } = useTasks();
  const [showForm, setShowForm] = useState(false);

  const handleCreate = async (taskData) => {
    const result = await createTask(taskData);
    if (result.success) setShowForm(false);
  };

  if (loading) return (
    <div className="flex items-center justify-center py-12 text-slate-400 text-sm">
      Cargando tareas...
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
          Tareas
          <span className="ml-2 text-xs font-normal text-slate-400">
            ({tasks.length})
          </span>
        </h2>
        {canCreate && !showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="px-4 py-2 text-sm rounded-md bg-slate-700 text-white hover:bg-slate-800 transition-colors"
          >
            + Nueva tarea
          </button>
        )}
      </div>

      {/* Formulario */}
      {showForm && (
        <TaskForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}

      {/* Lista */}
      {tasks.length === 0 ? (
        <div className="text-center py-12 text-slate-400 text-sm border border-dashed border-gray-200 rounded-lg">
          No hay tareas todavía.
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {tasks.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              canEdit={canEdit}
              canDelete={canDelete}
              onUpdate={updateTask}
              onDelete={deleteTask}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;