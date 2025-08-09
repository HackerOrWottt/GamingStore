import { RequestHandler } from "express";
import { Cart, CartItem, CartResponse, AddToCartRequest, UpdateCartItemRequest } from "@shared/api";
import { products } from "../data/mockData";
import { authenticateToken } from "./auth";

// In-memory cart storage (in production, use Redis or database)
const carts = new Map<string, Cart>();

function getCartKey(req: any): string {
  // Check if user is authenticated
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (token) {
    // Get user ID from sessions (from auth.ts)
    const { sessions } = require('./auth');
    const userId = sessions.get(token);
    if (userId) {
      return `user-${userId}`;
    }
  }

  // Fall back to session-based cart for guests
  return `session-${req.headers['session-id'] || req.ip || 'default-session'}`;
}

function createEmptyCart(cartKey: string, userId?: string): Cart {
  return {
    id: `cart-${cartKey}`,
    userId,
    sessionId: cartKey.startsWith('session-') ? cartKey.replace('session-', '') : cartKey,
    items: [],
    subtotal: 0,
    tax: 0,
    shipping: 0,
    total: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

function calculateCartTotals(cart: Cart): void {
  cart.subtotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cart.tax = cart.subtotal * 0.08; // 8% tax
  cart.shipping = cart.subtotal > 50 ? 0 : 9.99; // Free shipping over $50
  cart.total = cart.subtotal + cart.tax + cart.shipping;
  cart.updatedAt = new Date().toISOString();
}

export const getCart: RequestHandler = (req, res) => {
  try {
    const cartKey = getCartKey(req);
    let cart = carts.get(cartKey);

    if (!cart) {
      const userId = cartKey.startsWith('user-') ? cartKey.replace('user-', '') : undefined;
      cart = createEmptyCart(cartKey, userId);
      carts.set(cartKey, cart);
    }

    const response: CartResponse = { cart };
    res.json(response);
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
};

export const addToCart: RequestHandler = [authenticateToken, (req, res) => {
  try {
    const cartKey = getCartKey(req);
    const { productId, quantity }: AddToCartRequest = req.body;

    if (!productId || !quantity || quantity <= 0) {
      return res.status(400).json({ error: 'Invalid product ID or quantity' });
    }

    const product = products.find(p => p.id === productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }

    let cart = carts.get(cartKey);
    if (!cart) {
      const userId = cartKey.startsWith('user-') ? cartKey.replace('user-', '') : undefined;
      cart = createEmptyCart(cartKey, userId);
    }

    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(item => item.productId === productId);
    
    if (existingItemIndex >= 0) {
      // Update existing item
      cart.items[existingItemIndex].quantity += quantity;
      if (cart.items[existingItemIndex].quantity > product.stock) {
        cart.items[existingItemIndex].quantity = product.stock;
      }
    } else {
      // Add new item
      const cartItem: CartItem = {
        id: `item-${Date.now()}-${productId}`,
        productId,
        product,
        quantity,
        price: product.price,
        addedAt: new Date().toISOString()
      };
      cart.items.push(cartItem);
    }

    calculateCartTotals(cart);
    carts.set(cartKey, cart);

    const response: CartResponse = { cart };
    res.json(response);
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
}];

export const updateCartItem: RequestHandler = [authenticateToken, (req, res) => {
  try {
    const cartKey = getCartKey(req);
    const { itemId } = req.params;
    const { quantity }: UpdateCartItemRequest = req.body;

    if (!quantity || quantity < 0) {
      return res.status(400).json({ error: 'Invalid quantity' });
    }

    let cart = carts.get(cartKey);
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(item => item.id === itemId);
    if (itemIndex === -1) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    if (quantity === 0) {
      // Remove item
      cart.items.splice(itemIndex, 1);
    } else {
      // Update quantity
      const product = cart.items[itemIndex].product;
      if (quantity > product.stock) {
        return res.status(400).json({ error: 'Insufficient stock' });
      }
      cart.items[itemIndex].quantity = quantity;
    }

    calculateCartTotals(cart);
    carts.set(cartKey, cart);

    const response: CartResponse = { cart };
    res.json(response);
  } catch (error) {
    console.error('Error updating cart item:', error);
    res.status(500).json({ error: 'Failed to update cart item' });
  }
}];

export const removeCartItem: RequestHandler = [authenticateToken, (req, res) => {
  try {
    const cartKey = getCartKey(req);
    const { itemId } = req.params;

    let cart = carts.get(cartKey);
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(item => item.id === itemId);
    if (itemIndex === -1) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    cart.items.splice(itemIndex, 1);
    calculateCartTotals(cart);
    carts.set(cartKey, cart);

    const response: CartResponse = { cart };
    res.json(response);
  } catch (error) {
    console.error('Error removing cart item:', error);
    res.status(500).json({ error: 'Failed to remove cart item' });
  }
}];

export const clearCart: RequestHandler = [authenticateToken, (req, res) => {
  try {
    const cartKey = getCartKey(req);
    const userId = cartKey.startsWith('user-') ? cartKey.replace('user-', '') : undefined;
    const cart = createEmptyCart(cartKey, userId);
    carts.set(cartKey, cart);

    const response: CartResponse = { cart };
    res.json(response);
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({ error: 'Failed to clear cart' });
  }
}];
