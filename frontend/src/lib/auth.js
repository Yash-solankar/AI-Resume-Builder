import { setAccessToken, apiRequest } from './api';

// This function is called from your login/signup page
export const loginUser = (token) => {
  setAccessToken(token);
};

export const logoutUser = () => {
  // Clear the in-memory token
  setAccessToken('');
  // Call the backend endpoint to clear the httpOnly cookie
  apiRequest('/auth/logout', { method: 'POST' }).catch(console.error);
};