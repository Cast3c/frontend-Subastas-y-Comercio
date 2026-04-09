import { useState, useEffect } from "react";
import api from "../api/axios";

const useUsers = () => {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/api/users");
      setUsers(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Error al cargar usuarios");
    } finally {
      setLoading(false);
    }
  };

  const createUser = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post("/api/users", userData);
      setUsers((prev) => [...prev, res.data]);
      return { succes: true };
    } catch (err) {
      setError(err.response?.data?.error || "Error al crear usuario");
      return{success: false};
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (id, userData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.put(`/api/users/${id}`, userData);
      setUsers((prev) => prev.map((u) => (u.id === id ? res.data : u)));
      return { success: true };
    } catch (err) {
      setError(err.response?.data?.error || "Error al actualizar usuario");
      return {success: false}
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await api.delete(`/api/users/${id}`);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      return{ success: true };
    } catch (err) {
      setError(err.response?.data?.error || "Error al eliminar usuario");
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return { users, loading, error, fetchUsers, createUser, updateUser, deleteUser };
};

export default useUsers;