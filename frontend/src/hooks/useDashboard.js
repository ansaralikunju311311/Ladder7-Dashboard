import { useState, useEffect, useCallback } from 'react';
import { fetchDashboardStats } from '../services/api';

export const useDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getStats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetchDashboardStats();
      setStats(res.data);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard metrics');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getStats();
  }, [getStats]);

  return { stats, loading, error, refreshStats: getStats };
};

export default useDashboard;
