const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  image: { type: String },
  rating: { type: Number, default: 0 },
  originalPrice: { type: Number },
  discount: { type: Number, default: 0 },
  warranty: { type: String },
  exchange: { type: String }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', ProductSchema);