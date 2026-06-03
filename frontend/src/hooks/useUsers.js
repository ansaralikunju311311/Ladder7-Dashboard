import { useState, useEffect, useCallback } from 'react';
import { fetchUsers, createUser, updateUser, deleteUser } from '../services/api';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    sortBy: 'createdAt',
    order: 'desc',
    page: 1,
    limit: 10,
  });

  const getUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetchUsers(filters);
      setUsers(res.data);
      setPagination(res.pagination);
    } catch (err) {
      setError(err.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const handleCreateUser = async (userData) => {
    try {
      await createUser(userData);
      getUsers();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const handleUpdateUser = async (id, userData) => {
    try {
      await updateUser(id, userData);
      getUsers();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      await deleteUser(id);
      getUsers();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const updateFilters = (newFilters) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
      // If updating search, status or limit, reset page to 1
      page: newFilters.page !== undefined ? newFilters.page : (newFilters.search !== undefined || newFilters.status !== undefined || newFilters.limit !== undefined ? 1 : prev.page),
    }));
  };

  return {
    users,
    pagination,
    loading,
    error,
    filters,
    updateFilters,
    createUser: handleCreateUser,
    updateUser: handleUpdateUser,
    deleteUser: handleDeleteUser,
    refreshUsers: getUsers,
  };
};

export default useUsers;
