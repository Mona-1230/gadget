const Product = require("../model/Product");

const getProduct = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const postProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json({ success: true, product });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.status(200).json({ success: true, product });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.status(200).json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const seedProducts = async (req, res) => {
  try {
    const sampleProducts = [
      {
        name: "iPhone 15 Pro",
        price: 134900,
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=200&h=200&fit=crop",
        description: "Latest iPhone with titanium design and A17 Pro chip.",
        rating: 4.8
      },
      {
        name: "MacBook Air M3",
        price: 114900,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&h=200&fit=crop",
        description: "Ultra-thin laptop with M3 chip and all-day battery life.",
        rating: 4.7
      }
    ];
    
    await Product.deleteMany({});
    await Product.insertMany(sampleProducts);
    res.status(200).json({ success: true, message: "Products seeded successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getProduct, postProduct, updateProduct, deleteProduct, seedProducts };