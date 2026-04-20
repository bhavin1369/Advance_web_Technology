const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      indexed: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      indexed: true,
    },
    category: {
      type: String,
      required: true,
      indexed: true,
    },
    brand: {
      type: String,
      indexed: true,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    stock: {
      type: Number,
      default: 0,
    },
    tags: [
      {
        type: String,
        indexed: true,
      }
    ],
    images: [String],
    specifications: mongoose.Schema.Types.Mixed,
    inStock: {
      type: Boolean,
      default: true,
      indexed: true,
    },
  },
  { timestamps: true }
);

// Text index for search
productSchema.index({ name: 'text', description: 'text', brand: 'text' });

module.exports = mongoose.model('Product', productSchema);
