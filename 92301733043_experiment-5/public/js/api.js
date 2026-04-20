// API Base URL
const API_BASE_URL = 'http://localhost:3000/api';

// Helper class for API calls
class APIClient {
  constructor() {
    this.token = localStorage.getItem('token');
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  setToken(token) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('token');
  }

  // Auth endpoints
  register(data) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  login(data) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  getMe() {
    return this.request('/auth/me');
  }

  logout() {
    return this.request('/auth/logout', { method: 'POST' });
  }

  updateProfile(data) {
    return this.request('/auth/update-profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  changePassword(data) {
    return this.request('/auth/change-password', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Posts endpoints
  getPosts(page = 1, limit = 10, filters = {}) {
    const params = new URLSearchParams({
      page,
      limit,
      ...filters,
    });
    return this.request(`/posts?${params}`);
  }

  getPostById(id) {
    return this.request(`/posts/${id}`);
  }

  createPost(data) {
    return this.request('/posts', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  updatePost(id, data) {
    return this.request(`/posts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  deletePost(id) {
    return this.request(`/posts/${id}`, { method: 'DELETE' });
  }

  likePost(id) {
    return this.request(`/posts/${id}/like`, { method: 'POST' });
  }

  addComment(id, text) {
    return this.request(`/posts/${id}/comments`, {
      method: 'POST',
      body: JSON.stringify({ text }),
    });
  }

  deleteComment(postId, commentId) {
    return this.request(`/posts/${postId}/comments/${commentId}`, {
      method: 'DELETE',
    });
  }

  getUserPosts(userId, page = 1, limit = 10) {
    return this.request(`/posts/user/${userId}?page=${page}&limit=${limit}`);
  }

  // Users endpoints
  getUsers(page = 1, limit = 10) {
    return this.request(`/users?page=${page}&limit=${limit}`);
  }

  getUserById(id) {
    return this.request(`/users/${id}`);
  }

  searchUsers(query) {
    return this.request(`/users/search?q=${encodeURIComponent(query)}`);
  }

  updateUser(id, data) {
    return this.request(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  deleteUser(id) {
    return this.request(`/users/${id}`, { method: 'DELETE' });
  }
}

// Create global API client instance
const api = new APIClient();
