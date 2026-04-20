// Auth State Manager
class AuthManager {
  constructor() {
    this.user = null;
    this.isAuthenticated = false;
    this.listeners = [];
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach((listener) => listener(this.getState()));
  }

  getState() {
    return {
      user: this.user,
      isAuthenticated: this.isAuthenticated,
    };
  }

  async login(email, password) {
    try {
      const response = await api.login({ email, password });
      this.user = response.user;
      this.isAuthenticated = true;
      api.setToken(response.token);
      this.notify();
      return response;
    } catch (error) {
      this.logout();
      throw error;
    }
  }

  async register(name, email, password) {
    try {
      const response = await api.register({ name, email, password });
      this.user = response.user;
      this.isAuthenticated = true;
      api.setToken(response.token);
      this.notify();
      return response;
    } catch (error) {
      this.logout();
      throw error;
    }
  }

  async logout() {
    try {
      await api.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.user = null;
      this.isAuthenticated = false;
      api.clearToken();
      this.notify();
    }
  }

  async checkAuth() {
    try {
      const response = await api.getMe();
      this.user = response.user;
      this.isAuthenticated = true;
      this.notify();
      return true;
    } catch (error) {
      this.user = null;
      this.isAuthenticated = false;
      api.clearToken();
      this.notify();
      return false;
    }
  }

  async updateProfile(name, profile) {
    try {
      const response = await api.updateProfile({ name, profile });
      this.user = response.user;
      this.notify();
      return response;
    } catch (error) {
      throw error;
    }
  }

  async changePassword(currentPassword, newPassword) {
    try {
      return await api.changePassword({ currentPassword, newPassword });
    } catch (error) {
      throw error;
    }
  }
}

// Create global auth manager
const authManager = new AuthManager();

// Check auth on page load
document.addEventListener('DOMContentLoaded', () => {
  authManager.checkAuth();
});
