const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = localStorage.getItem('token');

    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    // Debug log for outgoing API requests
    console.log('[API REQUEST]', url, config);

    try {
      // Check if we're online
      if (!navigator.onLine) {
        throw new Error('No internet connection. Please check your network.');
      }

      const response = await fetch(url, config);

      // Handle response based on content type
      let data;
      const contentType = response.headers.get('content-type');

      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = { message: await response.text() };
      }

      if (!response.ok) {
        throw new Error(data.message || `Request failed with status ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error, url, config);
      
      // Handle specific error types
      if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
        throw new Error('Unable to connect to server. Please check if the server is running.');
      }
      
      if (error.message.includes('No internet connection')) {
        throw new Error('No internet connection. Please check your network.');
      }
      
      throw error;
    }
  }

  // Auth methods
  async register(userData) {
    // Registration should not set token in localStorage
    const response = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    return response;
  }

  async login(credentials) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    if (response.success && response.token) {
      localStorage.setItem('token', response.token);
    }

    return response;
  }

  async logout() {
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    return { success: true };
  }

  async getProfile() {
    return this.request('/auth/profile');
  }

  async updateProfile(userData) {
    return this.request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  // Product methods
  async getProducts(filters = {}) {
    try {
      const queryParams = new URLSearchParams();
      Object.keys(filters).forEach(key => {
        if (filters[key] !== undefined && filters[key] !== null) {
          // normalize filter keys to match backend
          const k = key === 'isNewArrival' ? 'newArrivals' : key;
          queryParams.append(k, filters[key]);
        }
      });
      const queryString = queryParams.toString();
      const endpoint = `/products${queryString ? `?${queryString}` : ''}`;
      return await this.request(endpoint);
    } catch (error) {
      return { success: false, message: error.message || 'Failed to fetch products' };
    }
  }

  async getProductById(id) {
    return this.request(`/products/${id}`);
  }

  async getProductsByCategory(category, filters = {}) {
    const queryParams = new URLSearchParams();

    Object.keys(filters).forEach(key => {
      if (filters[key] !== undefined && filters[key] !== null) {
        queryParams.append(key, filters[key]);
      }
    });

    const queryString = queryParams.toString();
    const endpoint = `/products/category/${category}${queryString ? `?${queryString}` : ''}`;

    return this.request(endpoint);
  }

  async searchProducts(query, filters = {}) {
    const queryParams = new URLSearchParams({ q: query });

    Object.keys(filters).forEach(key => {
      if (filters[key] !== undefined && filters[key] !== null) {
        queryParams.append(key, filters[key]);
      }
    });

    return this.request(`/products/search?${queryParams.toString()}`);
  }

  // Cart methods
  async getCart() {
    return this.request('/cart');
  }

  async addToCart(productData) {
    return this.request('/cart/add', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  }

  async updateCartItem(itemId, quantity) {
    return this.request(`/cart/item/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    });
  }

  async removeFromCart(itemId) {
    return this.request(`/cart/item/${itemId}`, {
      method: 'DELETE',
    });
  }

  async clearCart() {
    return this.request('/cart/clear', {
      method: 'DELETE',
    });
  }

  // Order methods
  async createOrder(orderData) {
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async getOrders(page = 1, limit = 10) {
    return this.request(`/orders?page=${page}&limit=${limit}`);
  }

  async getOrderById(id) {
    return this.request(`/orders/${id}`);
  }

  async updateOrderStatus(id, status) {
    return this.request(`/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  async cancelOrder(id) {
    return this.request(`/orders/${id}/cancel`, {
      method: 'PUT',
    });
  }
}

const apiService = new ApiService();
export default apiService;