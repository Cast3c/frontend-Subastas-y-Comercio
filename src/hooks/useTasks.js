import { useState, useEffect } from "react";
import api from "../api/axios";

const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // GET — traer todas las tareas
  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/api/tasks");
      setTasks(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Error al cargar tareas");
    } finally {
      setLoading(false);
    }
  };

  // POST — crear tarea
  const createTask = async (taskData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post("/api/tasks", taskData);
      setTasks((prev) => [...prev, res.data]);
      return res.data;
    } catch (err) {
      setError(err.response?.data?.error || "Error al crear tarea");
    } finally {
      setLoading(false);
    }
  };

  // PUT — actualizar tarea
  const updateTask = async (id, taskData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.put(`/api/tasks?id=${id}`, taskData);
      setTasks((prev) => prev.map((t) => (t.id === id ? res.data : t)));
      return res.data;
    } catch (err) {
      setError(err.response?.data?.error || "Error al actualizar tarea");
    } finally {
      setLoading(false);
    }
  };

  // DELETE — eliminar tarea
  const deleteTask = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await api.delete(`/api/tasks?id=${id}`);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.response?.data?.error || "Error al eliminar tarea");
    } finally {
      setLoading(false);
    }
  };

  // Cargar tareas al montar el componente
  useEffect(() => {
    fetchTasks();
  }, []);

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
  };
};

export default useTasks;