import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('access_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Authentication services
export const authService = {
  register: (userData: any) => api.post('/auth/register/', userData),
  login: (credentials: any) => api.post('/auth/login/', credentials),
  getCurrentUser: () => api.get('/auth/me/'),
  logout: () => {
    localStorage.removeItem('access_token');
  }
};

// Post services
export const postService = {
  // Get all posts
  getPosts: () => api.get('/posts/'),
  
  // Get single post
  getPost: (id: number) => api.get(`/posts/${id}/`),
  
  // Create new post (with file upload support)
  createPost: (postData: FormData) => {
    return api.post('/posts/', postData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  
  // Update post
  updatePost: (id: number, postData: any) => api.put(`/posts/${id}/`, postData),
  
  // Delete post
  deletePost: (id: number) => api.delete(`/posts/${id}/`),
  
  // Like/unlike post
  likePost: (postId: number) => api.post(`/posts/${postId}/like/`),
  
  // Check if user liked a post
  checkLike: (postId: number) => api.get(`/posts/${postId}/check-like/`),
};

// Comment services
export const commentService = {
  // Get comments for a post
  getComments: (postId: number) => api.get(`/posts/${postId}/comments/`),
  
  // Create comment
  createComment: (postId: number, commentData: any) => 
    api.post(`/posts/${postId}/comments/`, commentData),
  
  // Update comment
  updateComment: (commentId: number, commentData: any) => 
    api.put(`/comments/${commentId}/`, commentData),
  
  // Delete comment
  deleteComment: (commentId: number) => api.delete(`/comments/${commentId}/`),
};

// Profile services
export const profileService = {
  // Get profile
  getProfile: (userId: number) => api.get(`/profiles/${userId}/`),
  
  // Update profile
  updateProfile: (userId: number, profileData: any) => 
    api.put(`/profiles/${userId}/`, profileData),
};

// Homepage services
export const homepageService = {
  // Get homepage statistics
  getStats: () => api.get('/homepage-stats/'),
};

// Utility function for file uploads
export const createFormData = (data: any): FormData => {
  const formData = new FormData();
  
  Object.keys(data).forEach(key => {
    if (data[key] !== null && data[key] !== undefined) {
      formData.append(key, data[key]);
    }
  });
  
  return formData;
};

// Utility function to check if user is authenticated
export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem('access_token');
};

// Utility function to get auth token
export const getToken = (): string | null => {
  return localStorage.getItem('access_token');
};

// Utility function to set auth token
export const setToken = (token: string): void => {
  localStorage.setItem('access_token', token);
};

// Utility function to remove auth token
export const removeToken = (): void => {
  localStorage.removeItem('access_token');
};

export default api;