// API Configuration
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://skinglow-aws-1.onrender.com/api'
  : 'http://localhost:5000/api';

// Auth token management
const getAuthToken = () => localStorage.getItem('authToken');
const setAuthToken = (token) => localStorage.setItem('authToken', token);
const removeAuthToken = () => localStorage.removeItem('authToken');

// Generic API request helper
const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    if (!response.ok) {
      if (response.status === 401) {
        removeAuthToken();
        window.location.href = '/login';
      }
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error);
    throw error;
  }
};

// Product API
export const productAPI = {
  getProducts: () => apiRequest('/getproduct'),
  addProduct: (data) => apiRequest('/postProduct', { method: 'POST', body: JSON.stringify(data) }),
  updateProduct: (id, data) => apiRequest(`/updateProduct/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProduct: (id) => apiRequest(`/deleteProduct/${id}`, { method: 'DELETE' }),
  seedProducts: () => apiRequest('/seedProducts', { method: 'POST' }),
};

// User/Auth API
export const authAPI = {
  register: async (userData) => {
    const response = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    if (response.token) setAuthToken(response.token);
    return response;
  },
  
  login: async (credentials) => {
    const response = await apiRequest('/auth/login', {
      method: 'POST', 
      body: JSON.stringify(credentials),
    });
    if (response.token) setAuthToken(response.token);
    return response;
  },
  
  logout: () => {
    removeAuthToken();
    window.location.href = '/login';
  },
  
  getUsers: () => apiRequest('/auth/getUsers'),
  isAuthenticated: () => !!getAuthToken(),
};

// Order API
export const orderAPI = {
  createOrder: (orderData) => apiRequest('/orders', { method: 'POST', body: JSON.stringify(orderData) }),
  getUserOrders: (userId) => apiRequest(`/orders/user/${userId}`),
  getAllOrders: () => apiRequest('/orders'),
  updateOrderStatus: (id, status) => apiRequest(`/orders/${id}`, { 
    method: 'PUT', 
    body: JSON.stringify({ status }) 
  }),
};

// Cart management (localStorage based)
export const cartAPI = {
  getCart: () => JSON.parse(localStorage.getItem('cart') || '[]'),
  
  addToCart: (product) => {
    const cart = cartAPI.getCart();
    const existingItem = cart.find(item => item._id === product._id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    return cart;
  },
  
  removeFromCart: (productId) => {
    const cart = cartAPI.getCart().filter(item => item._id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    return cart;
  },
  
  updateQuantity: (productId, quantity) => {
    const cart = cartAPI.getCart();
    const item = cart.find(item => item._id === productId);
    
    if (item) {
      if (quantity <= 0) {
        return cartAPI.removeFromCart(productId);
      }
      item.quantity = quantity;
      localStorage.setItem('cart', JSON.stringify(cart));
    }
    
    return cart;
  },
  
  clearCart: () => {
    localStorage.removeItem('cart');
    return [];
  },
  
  getCartTotal: () => {
    return cartAPI.getCart().reduce((total, item) => total + (item.price * item.quantity), 0);
  },
};

export { getAuthToken, setAuthToken, removeAuthToken };