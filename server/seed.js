import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js'; 

dotenv.config();

const products = [
  {
    name: "Red Roses",
    price: 59.99,
    category: "Bouquet",
    image: "roses.jpg",
    description: "Classic red roses for romance. 10 stems"
  },
  {
    name: "Tulips",
    price: 34.99,
    category: "Bouquet",
    image: "tulips.jpg",
    description: "Gentle tulips for springtime joy."
  },
  {
    name: "Sunflowers",
    price: 29.99,
    category: "Bouquet",
    image: "sunflower.jpg",
    description: "Brighten any day with a happy bunch of sunflowers."
  },
  {
    name: "Mixed Seasonal",
    price: 79.99,
    category: "Bouquet",
    image: "seasonal.jpg",
    description: "A fresh mix of seasonal flowers."
  },
  {
    name: "Daisies in Vase",
    price: 49.99,
    category: "Bouquet",
    image: "daisy.jpg",
    description: "A charming arrangement of white daisies in a vase."
  },
  {
    name: "Chrysanthemums",
    price: 89.99,
    category: "Bouquet",
    image: "chrys.jpg",
    description: "Elegant chrysanthemums for the refined flower lover."
  },
    {
    name: "Orchids",
    price: 299.99,
    category: "Potted",
    image: "orchid.jpg",
    description: "Elegant orchids for the refined flower lover."
  }, 
  {
    name: "Exotic  Bouquets",
    price: 799.99,
    category: "Bouquet",
    image: "exotic.jpg",
    description: "Elegant exotic flowers for a luxurious touch."
  }, 
  {
    name: "Hibiscus",
    price: 199.99,
    category: "Potted",
    image: "hibiscus.jpg",
    description: "Tropical hibiscus for a vibrant touch."
  },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany(); // clear existing
    await Product.insertMany(products);
    console.log("✅ Products seeded!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedProducts();
