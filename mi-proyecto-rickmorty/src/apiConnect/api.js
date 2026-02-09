/**
 * Base URL for Rick and Morty API
 */
export const API_BASE_URL = 'https://rickandmortyapi.com/api';

/**
 * Generic API Fetcher
 * @param {string} endpoint - The endpoint to append to base URL (e.g., '/character') or full URL
 * @param {Object} options - Fetch options
 * @returns {Promise<any>} - JSON response
 */
export const apiConnect = async (endpoint, options = {}) => {
  // Check if endpoint is full URL or partial
  const url = endpoint.startsWith('http') 
    ? endpoint 
    : `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : '/' + endpoint}`;

  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Connect Error:', error);
    throw error;
  }
};
