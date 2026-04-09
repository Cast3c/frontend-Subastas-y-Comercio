import useTasks from "../hooks/useTasks";

const Tasks = () => {
  const { tasks, loading, error, createTask, deleteTask, updateTask } = useTasks();

  const handleCreate = async () => {
    await createTask({ title: "Nueva tarea", description: "Descripción" });
  };

  if (loading) return <p>Cargando...</p>;
  if (error)   return <p>Error: {error}</p>;

  return (
    <div>
      <button onClick={handleCreate}>Agregar tarea</button>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title}
            <button onClick={() => deleteTask(task.id)}>Eliminar</button>
            <button onClick={() => updateTask(task.id, { title: "Actualizada" })}>
              Editar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Tasks;