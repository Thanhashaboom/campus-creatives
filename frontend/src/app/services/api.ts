console.log('🌐 Environment Check:');
console.log('- NODE_ENV:', process.env.NODE_ENV);
console.log('- API URL from env:', process.env.NEXT_PUBLIC_API_URL);
console.log('- App Name:', process.env.NEXT_PUBLIC_APP_NAME);
// export default api;
import axios from 'axios';

// Auto-detect environment and set API URL
const isProduction = process.env.NODE_ENV === 'production';
const API_URL = isProduction 
  ? 'https://thanhashaboom.pythonanywhere.com/api'  // Production backend
  : 'http://localhost:8000/api';                    // Development backend

console.log('🌐 API Configuration:');
console.log('- Environment:', isProduction ? 'Production' : 'Development');
console.log('- API URL:', API_URL);

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log request for debugging
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    
    return config;
  },
  (error) => {
    console.error('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

// Handle response errors globally
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ API Response Error:', error.response?.status, error.config?.url);
    
    if (error.response) {
      // Server responded with error status
      switch (error.response.status) {
        case 401:
          // Unauthorized - token expired or invalid
          console.warn('🛑 Authentication failed, redirecting to login...');
          localStorage.removeItem('access_token');
          if (typeof window !== 'undefined') {
            window.location.href = '/login';
          }
          break;
          
        case 403:
          // Forbidden - no permission
          console.error('🚫 Access forbidden');
          break;
          
        case 404:
          // Not found
          console.error('🔍 Resource not found');
          break;
          
        case 500:
          // Server error
          console.error('💥 Server error');
          break;
          
        default:
          console.error('⚠️ API error:', error.response.status);
      }
    } else if (error.request) {
      // Network error - no response received
      console.error('🌐 Network error - cannot reach server');
      console.error('Please check:');
      console.error('1. Is the backend server running?');
      console.error('2. Is the API URL correct?', API_URL);
      console.error('3. Are you connected to the internet?');
    } else {
      // Other error
      console.error('⚡ Unexpected error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// Authentication services
export const authService = {
  // Register new user
  register: (userData: any) => {
    console.log('👤 Registering new user:', userData.username);
    return api.post('/auth/register/', userData);
  },
  
  // Login user
  login: (credentials: any) => {
    console.log('🔑 Logging in user:', credentials.username);
    return api.post('/auth/login/', credentials);
  },
  
  // Get current user profile
  getCurrentUser: () => {
    console.log('📊 Fetching current user');
    return api.get('/auth/me/');
  },
  
  // Logout (client-side only)
  logout: () => {
    console.log('👋 Logging out user');
    localStorage.removeItem('access_token');
  }
};

// Post services
export const postService = {
  // Get all posts
  getPosts: () => {
    console.log('📝 Fetching all posts');
    return api.get('/posts/');
  },
  
  // Get single post
  getPost: (id: number) => {
    console.log('📄 Fetching post:', id);
    return api.get(`/posts/${id}/`);
  },
  
  // Create new post
  createPost: (postData: FormData) => {
    console.log('➕ Creating new post');
    return api.post('/posts/', postData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  
  // Update post
  updatePost: (id: number, postData: any) => {
    console.log('✏️ Updating post:', id);
    return api.put(`/posts/${id}/`, postData);
  },
  
  // Delete post
  deletePost: (id: number) => {
    console.log('🗑️ Deleting post:', id);
    return api.delete(`/posts/${id}/`);
  },
  
  // Like/unlike post
  likePost: (postId: number) => {
    console.log('❤️ Toggling like for post:', postId);
    return api.post(`/posts/${postId}/like/`);
  },
  
  // Check if user liked a post
  checkLike: (postId: number) => {
    console.log('🔍 Checking like status for post:', postId);
    return api.get(`/posts/${postId}/check-like/`);
  }
};

// Comment services
export const commentService = {
  // Get comments for a post
  getComments: (postId: number) => {
    console.log('💬 Fetching comments for post:', postId);
    return api.get(`/posts/${postId}/comments/`);
  },
  
  // Create comment
  createComment: (postId: number, commentData: any) => {
    console.log('📝 Creating comment for post:', postId);
    return api.post(`/posts/${postId}/comments/`, commentData);
  },
  
  // Update comment
  updateComment: (commentId: number, commentData: any) => {
    console.log('✏️ Updating comment:', commentId);
    return api.put(`/comments/${commentId}/`, commentData);
  },
  
  // Delete comment
  deleteComment: (commentId: number) => {
    console.log('🗑️ Deleting comment:', commentId);
    return api.delete(`/comments/${commentId}/`);
  }
};

// Profile services
export const profileService = {
  // Get user profile
  getProfile: (userId: number) => {
    console.log('👤 Fetching profile for user:', userId);
    return api.get(`/profiles/${userId}/`);
  },
  
  // Update profile
  updateProfile: (userId: number, profileData: any) => {
    console.log('✏️ Updating profile for user:', userId);
    return api.put(`/profiles/${userId}/`, profileData);
  }
};

// Homepage services
export const homepageService = {
  // Get homepage statistics
  getStats: () => {
    console.log('📊 Fetching homepage statistics');
    return api.get('/homepage-stats/');
  }
};

// Utility functions
export const apiUtils = {
  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    const token = localStorage.getItem('access_token');
    return !!token;
  },
  
  // Get authentication token
  getToken: (): string | null => {
    return localStorage.getItem('access_token');
  },
  
  // Set authentication token
  setToken: (token: string): void => {
    localStorage.setItem('access_token', token);
    console.log('🔐 Token saved to localStorage');
  },
  
  // Remove authentication token
  removeToken: (): void => {
    localStorage.removeItem('access_token');
    console.log('🔓 Token removed from localStorage');
  },
  
  // Test API connection
  testConnection: async (): Promise<boolean> => {
    try {
      console.log('🧪 Testing API connection...');
      const response = await api.get('/homepage-stats/');
      console.log('✅ API connection successful');
      return true;
    } catch (error) {
      console.error('❌ API connection failed');
      return false;
    }
  }
};

// Export API URL for debugging
export { API_URL };

export default api;