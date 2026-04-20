// Utility functions for DOM manipulation and common operations
const utils = {
  // DOM manipulation
  id: (id) => document.getElementById(id),
  qs: (selector) => document.querySelector(selector),
  qsa: (selector) => document.querySelectorAll(selector),

  // Element creation
  createElement: (tag, className = '', innerHTML = '') => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (innerHTML) el.innerHTML = innerHTML;
    return el;
  },

  // Event handling
  on: (el, event, handler) => el?.addEventListener(event, handler),
  off: (el, event, handler) => el?.removeEventListener(event, handler),

  // Show/Hide
  show: (el) => {
    if (el) el.style.display = '';
  },
  hide: (el) => {
    if (el) el.style.display = 'none';
  },
  toggle: (el) => {
    if (el) el.style.display = el.style.display === 'none' ? '' : 'none';
  },

  // Class manipulation
  addClass: (el, className) => el?.classList.add(className),
  removeClass: (el, className) => el?.classList.remove(className),
  toggleClass: (el, className) => el?.classList.toggle(className),
  hasClass: (el, className) => el?.classList.contains(className),

  // Attribute manipulation
  attr: (el, name, value) => {
    if (value === undefined) return el?.getAttribute(name);
    el?.setAttribute(name, value);
  },

  // Text content
  text: (el, content) => {
    if (content === undefined) return el?.textContent;
    if (el) el.textContent = content;
  },

  // HTML content
  html: (el, content) => {
    if (content === undefined) return el?.innerHTML;
    if (el) el.innerHTML = content;
  },

  // Value (for inputs)
  val: (el) => el?.value,

  // Form handling
  serializeForm: (form) => {
    const formData = new FormData(form);
    const data = {};
    for (const [key, value] of formData.entries()) {
      data[key] = value;
    }
    return data;
  },

  // Parent/children navigation
  parent: (el) => el?.parentElement,
  children: (el) => el?.children,

  // Remove element
  remove: (el) => el?.remove(),

  // Clear element
  clear: (el) => {
    if (el) el.innerHTML = '';
  },

  // Toast notifications
  toast: (message, type = 'info', duration = 3000) => {
    const toast = utils.createElement('div', `toast toast-${type}`, message);
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background-color: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196F3'};
      color: white;
      padding: 15px 20px;
      border-radius: 4px;
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);
      z-index: 10000;
      animation: slideIn 0.3s ease-in-out;
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease-in-out';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  // Date formatting
  formatDate: (date) => {
    if (typeof date === 'string') date = new Date(date);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  },

  // Time formatting
  formatTime: (date) => {
    if (typeof date === 'string') date = new Date(date);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  },

  // Relative time
  timeAgo: (date) => {
    if (typeof date === 'string') date = new Date(date);
    const seconds = Math.floor((new Date() - date) / 1000);

    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + ' years ago';

    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + ' months ago';

    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + ' days ago';

    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + ' hours ago';

    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + ' minutes ago';

    return Math.floor(seconds) + ' seconds ago';
  },

  // Validation
  validateEmail: (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },

  // URL parameters
  getUrlParam: (param) => {
    const params = new URLSearchParams(window.location.search);
    return params.get(param);
  },

  // Debounce
  debounce: (func, wait) => {
    let timeout;
    return function (...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  },

  // Throttle
  throttle: (func, limit) => {
    let inThrottle;
    return function (...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  },

  // Deep clone
  deepClone: (obj) => JSON.parse(JSON.stringify(obj)),
};
