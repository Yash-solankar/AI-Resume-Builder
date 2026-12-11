'use client';
// In-memory storage for the access toke
let accessToken = '';

export const getAccessToken = () => accessToken;

export const setAccessToken = (token) => {
  accessToken = token;
};

// Function to get a new access token from the refresh token
const refreshAccessToken = async () => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`, {
      method: 'POST',
      credentials: 'include', // Essential for sending cookies
    });

    // FIX 1: Don't throw an error, just return null silently
    if (!res.ok) {
      setAccessToken('');
      return null;
    }

    const data = await res.json();
    setAccessToken(data.accessToken);
    return data.accessToken;
  } catch (error) {
    // Fail silently
    setAccessToken('');
    return null;
  }
};

export async function apiRequest(path, options = {}) {
  let token = getAccessToken();

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  
  if (!token && typeof window !== 'undefined') {
     token = localStorage.getItem('token'); 
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  } else {
    token = getAccessToken();
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
  }

  let res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    credentials: 'include',
    ...options,
    headers,
  });

  // If token expired (401), try refreshing it
  if (res.status === 401) {
    const newToken = await refreshAccessToken();

    if (newToken) {
      headers['Authorization'] = `Bearer ${newToken}`;
      // Retry the request with the new token
      res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
        credentials: 'include',
        ...options,
        headers,
      });
    } else {
      // FIX 2: Instead of throwing an error that crashes Next.js, return a specific object 
      // so your AuthContext knows the user just isn't logged in.
      return { error: 'Not authenticated', status: 401 };
    }
  }

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const errorMessage = errorData.msg || errorData.message || `Request failed with status ${res.status}`;
    throw new Error(errorMessage);
  }
  
  if (res.status === 204 || res.headers.get('content-length') === '0') {
    return { msg: 'Success' };
  }

  return res.json();
}

// ... Keep all your API FUNCTIONS (createNewResume, getUserResumes, etc.) exactly the same below here!
// --- API FUNCTIONS ---
// These functions now use the exported 'apiRequest'

/**
 * Creates a new resume for the logged-in user.
 * @param {Object} resumeData - The resume data (title, content, settings).
 * @returns {Promise<Object>} The created resume object.
 */
export const createNewResume = async (resumeData) => {
  return apiRequest('/resumes', {
    method: 'POST',
    body: JSON.stringify(resumeData),
  });
};

/**
 * Fetches all resumes for the logged-in user.
 * @returns {Promise<Array>} A list of resumes.
 */
export const getUserResumes = async () => {
  return apiRequest('/resumes', { // The route is /resumes
    method: 'GET',
  });
};

/**
 * Fetches a single resume by its ID.
 * @param {string} resumeId - The ID of the resume to fetch.
 * @returns {Promise<Object>} The resume object.
 */
export const getResumeById = async (resumeId) => {
  return apiRequest(`/resumes/${resumeId}`, {
    method: 'GET',
  });
};

/**
 * Updates an existing resume by its ID.
 * @param {string} resumeId - The ID of the resume to update.
 * @param {Object} resumeData - The data to update (title, content, settings).
 * @returns {Promise<Object>} The updated resume object.
 */
export const updateResume = async (resumeId, resumeData) => {
  return apiRequest(`/resumes/${resumeId}`, {
    method: 'PUT',
    body: JSON.stringify(resumeData),
  });
};

/**
 * Deletes a resume by its ID.
 * @param {string} resumeId - The ID of the resume to delete.
 * @returns {Promise<Object>} A confirmation message.
 */
export const deleteResume = async (resumeId) => {
  return apiRequest(`/resumes/${resumeId}`, {
    method: 'DELETE',
  });
};