// Legacy export for backward compatibility
export const products = fallbackProducts;

// Main products export that tries API first, falls back to static data
export const getProducts = async () => {
  try {
    const data = await productAPI.getAll();
    return data.products || data || fallbackProducts;
  } catch (error) {
    console.warn('Failed to fetch from API, using fallback data:', error);
    return fallbackProducts;
  }
};

export const staticProducts = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    price: 134900,
    originalPrice: 149900,
    discount: 10,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=200&h=200&fit=crop",
    description: "Latest flagship smartphone with A17 Pro chip and titanium design.",
    rating: 4.8,
    warranty: "2 Years Apple Warranty",
    exchange: "Up to ₹50,000 off on exchange"
  },
  {
    id: 2,
    name: "MacBook Pro 16",
    price: 249900,
    originalPrice: 279900,
    discount: 11,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&h=200&fit=crop",
    description: "Powerful laptop with M3 Max chip, 32GB RAM, and stunning display.",
    rating: 4.9,
    warranty: "1 Year International Warranty",
    exchange: "Up to ₹75,000 off on exchange"
  },
  {
    id: 3,
    name: "Apple Watch Ultra 2",
    price: 89900,
    originalPrice: 89900,
    discount: 0,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=200&h=200&fit=crop",
    description: "Rugged smartwatch with advanced health and fitness tracking.",
    rating: 4.7,
    warranty: "1 Year Apple Warranty",
    exchange: "Up to ₹25,000 off on exchange"
  },
  {
    id: 4,
    name: "iPad Pro 12.9",
    price: 112900,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=200&h=200&fit=crop",
    description: "Professional tablet with M2 chip and Liquid Retina XDR display.",
    rating: 4.6
  },
  {
    id: 5,
    name: "AirPods Pro 2",
    price: 26900,
    image: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=200&h=200&fit=crop",
    description: "Premium wireless earbuds with adaptive audio and noise cancellation.",
    rating: 4.5
  },
  {
    id: 6,
    name: "Samsung Galaxy S24 Ultra",
    price: 129999,
    originalPrice: 144999,
    discount: 10,
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=200&h=200&fit=crop",
    description: "Flagship Android phone with S Pen and 200MP camera system.",
    rating: 4.4,
    warranty: "1 Year Samsung Warranty",
    exchange: "Up to ₹45,000 off on exchange"
  },
  {
    id: 7,
    name: "Sony WH-1000XM5",
    price: 34990,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=200&h=200&fit=crop",
    description: "Industry-leading noise cancelling headphones with premium sound.",
    rating: 4.8
  },
  {
    id: 8,
    name: "Dell XPS 15",
    price: 159999,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=200&h=200&fit=crop",
    description: "Premium laptop with Intel i9, NVIDIA RTX 4060, and 4K display.",
    rating: 4.3
  },
  {
    id: 9,
    name: "Canon EOS R6 Mark II",
    price: 249999,
    image: "https://images.unsplash.com/photo-1606980707986-e1e7f0c0b249?w=200&h=200&fit=crop&random=1",
    description: "Professional mirrorless camera with 24MP sensor and 4K 60fps.",
    rating: 4.7
  },
  {
    id: 10,
    name: "Samsung Galaxy Tab S9",
    price: 79999,
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=200&h=200&fit=crop",
    description: "Premium Android tablet with S Pen and AMOLED display.",
    rating: 4.2
  },
  {
    id: 11,
    name: "Bose QuietComfort 45",
    price: 32900,
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=200&h=200&fit=crop",
    description: "Comfortable noise-cancelling headphones with balanced sound.",
    rating: 4.4
  },
  {
    id: 12,
    name: "Google Pixel 8 Pro",
    price: 106999,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=200&h=200&fit=crop",
    description: "AI-powered smartphone with exceptional camera and clean Android.",
    rating: 4.6
  },
  {
    id: 13,
    name: "HP Spectre x360",
    price: 139999,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    description: "Convertible laptop with Intel Evo, touchscreen, and premium build.",
    rating: 4.1
  },
  {
    id: 14,
    name: "Nikon Z8",
    price: 329999,
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=200&h=200&fit=crop",
    description: "High-resolution mirrorless camera with 45.7MP and 8K video.",
    rating: 4.8
  },
  {
    id: 15,
    name: "JBL Flip 6",
    price: 12999,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&h=200&fit=crop",
    description: "Portable Bluetooth speaker with powerful sound and waterproof design.",
    rating: 4.3
  },
  {
    id: 16,
    name: "Lenovo ThinkPad X1",
    price: 169999,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=200&h=200&fit=crop",
    description: "Business laptop with Intel vPro, military-grade durability.",
    rating: 4.2
  },
  {
    id: 17,
    name: "OnePlus 12",
    price: 64999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=200&fit=crop",
    description: "Flagship killer with Snapdragon 8 Gen 3 and 100W fast charging.",
    rating: 4.5
  },
  {
    id: 18,
    name: "Garmin Fenix 7",
    price: 74999,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=200&h=200&fit=crop",
    description: "Premium multisport GPS watch with solar charging and mapping.",
    rating: 4.6
  },
  {
    id: 19,
    name: "Microsoft Surface Pro 9",
    price: 119999,
    image: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=200&h=200&fit=crop",
    description: "Versatile 2-in-1 tablet with Intel i7 and detachable keyboard.",
    rating: 4.0
  },
  {
    id: 20,
  // API Configuration
export const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://skinglow-aws-1.onrender.com/api'
  : 'http://localhost:5000/api';

// API Helper Functions
const apiRequest = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error);
    throw error;
  }
};

// Product API
export const productAPI = {
  getAll: () => apiRequest('/getproduct'),
  create: (data) => apiRequest('/postProduct', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => apiRequest(`/updateProduct/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => apiRequest(`/deleteProduct/${id}`, { method: 'DELETE' }),
};

// User API
export const userAPI = {
  register: (data) => apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  login: (data) => apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  getAll: () => apiRequest('/auth/getUsers'),
};

// Order API
export const orderAPI = {
  create: (data) => apiRequest('/orders', { method: 'POST', body: JSON.stringify(data) }),
  getByUser: (userId) => apiRequest(`/orders/user/${userId}`),
  getAll: () => apiRequest('/orders'),
};

// Fallback products for development
export const fallbackProducts = [
  {
    _id: "1",
    name: "iPhone 15 Pro",
    price: 134900,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=200&h=200&fit=crop",
    description: "Latest iPhone with titanium design and A17 Pro chip."
  },
  {
    _id: "2", 
    name: "MacBook Air M3",
    price: 114900,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&h=200&fit=crop",
    description: "Ultra-thin laptop with M3 chip and all-day battery life."
  }
]