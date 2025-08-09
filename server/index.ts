import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { getProducts, getProduct, getFeaturedProducts, getTrendingProducts } from "./routes/products";
import { getCategories, getCategory } from "./routes/categories";
import { getCart, addToCart, updateCartItem, removeCartItem, clearCart } from "./routes/cart";
import { login, register, logout, getCurrentUser, authenticateToken } from "./routes/auth";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Product routes
  app.get("/api/products", getProducts);
  app.get("/api/products/featured", getFeaturedProducts);
  app.get("/api/products/trending", getTrendingProducts);
  app.get("/api/products/:id", getProduct);

  // Category routes
  app.get("/api/categories", getCategories);
  app.get("/api/categories/:id", getCategory);

  // Cart routes
  app.get("/api/cart", getCart);
  app.post("/api/cart/add", addToCart);
  app.put("/api/cart/items/:itemId", updateCartItem);
  app.delete("/api/cart/items/:itemId", removeCartItem);
  app.delete("/api/cart", clearCart);

  // Authentication routes
  app.post("/api/auth/login", login);
  app.post("/api/auth/register", register);
  app.post("/api/auth/logout", logout);
  app.get("/api/auth/me", getCurrentUser);

  return app;
}
