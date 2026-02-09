import { useState, useEffect } from 'react';
import { apiConnect } from '../apiConnect/api';

/**
 * Custom hook to fetch data using apiConnect
 * @param {string} url - Partial endpoint or full URL
 */
export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        // apiConnect handles base URL logic if needed, but here we expect 'url' 
        // to be what the component passes (often full URL from pagination or partial)
        const result = await apiConnect(url);
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (url) {
      fetchData();
    }
  }, [url]);

  return { data, loading, error };
};

