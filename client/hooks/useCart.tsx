import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Cart } from '@shared/api';
import { useAuth } from './useAuth';
import { toast } from '@/hooks/use-toast';

interface CartContextType {
  cart: Cart | null;
  cartItemCount: number;
  addToCart: (productId: string, quantity?: number) => Promise<boolean>;
  updateCartItem: (itemId: string, quantity: number) => Promise<boolean>;
  removeFromCart: (itemId: string) => Promise<boolean>;
  clearCart: () => Promise<boolean>;
  refreshCart: () => Promise<void>;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  const cartItemCount = cart?.items.reduce((total, item) => total + item.quantity, 0) || 0;

  const getAuthHeaders = () => {
    const token = localStorage.getItem('auth_token');
    return token ? { 'Authorization': `Bearer ${token}` } : {};
  };

  const fetchCart = async () => {
    if (!isAuthenticated) {
      // If not authenticated, set empty cart
      setCart({
        id: 'empty-cart',
        sessionId: 'empty',
        items: [],
        subtotal: 0,
        tax: 0,
        shipping: 0,
        total: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/cart', {
        headers: getAuthHeaders()
      });
      if (response.ok) {
        const cartData = await response.json();
        setCart(cartData.cart);
      } else {
        // If fetch fails, set empty cart
        setCart({
          id: 'empty-cart',
          sessionId: 'empty',
          items: [],
          subtotal: 0,
          tax: 0,
          shipping: 0,
          total: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
      // If fetch fails, set empty cart
      setCart({
        id: 'empty-cart',
        sessionId: 'empty',
        items: [],
        subtotal: 0,
        tax: 0,
        shipping: 0,
        total: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = async (productId: string, quantity: number = 1): Promise<boolean> => {
    if (!isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to add items to your cart.",
        variant: "destructive"
      });
      return false;
    }

    try {
      const response = await fetch('/api/cart/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders()
        },
        body: JSON.stringify({ productId, quantity })
      });

      if (response.ok) {
        const cartData = await response.json();
        setCart(cartData.cart);
        toast({
          title: "Added to Cart",
          description: "Item has been added to your cart successfully.",
        });
        return true;
      } else {
        const errorData = await response.json();
        toast({
          title: "Error",
          description: errorData.error || "Failed to add item to cart.",
          variant: "destructive"
        });
      }
      return false;
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive"
      });
      return false;
    }
  };

  const updateCartItem = async (itemId: string, quantity: number): Promise<boolean> => {
    if (!isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to modify your cart.",
        variant: "destructive"
      });
      return false;
    }

    try {
      const response = await fetch(`/api/cart/items/${itemId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders()
        },
        body: JSON.stringify({ quantity })
      });

      if (response.ok) {
        const cartData = await response.json();
        setCart(cartData.cart);
        return true;
      } else {
        const errorData = await response.json();
        toast({
          title: "Error",
          description: errorData.error || "Failed to update cart item.",
          variant: "destructive"
        });
      }
      return false;
    } catch (error) {
      console.error('Error updating cart item:', error);
      toast({
        title: "Error",
        description: "Failed to update cart item. Please try again.",
        variant: "destructive"
      });
      return false;
    }
  };

  const removeFromCart = async (itemId: string): Promise<boolean> => {
    if (!isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to modify your cart.",
        variant: "destructive"
      });
      return false;
    }

    try {
      const response = await fetch(`/api/cart/items/${itemId}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });

      if (response.ok) {
        const cartData = await response.json();
        setCart(cartData.cart);
        return true;
      } else {
        const errorData = await response.json();
        toast({
          title: "Error",
          description: errorData.error || "Failed to remove item from cart.",
          variant: "destructive"
        });
      }
      return false;
    } catch (error) {
      console.error('Error removing from cart:', error);
      toast({
        title: "Error",
        description: "Failed to remove item from cart. Please try again.",
        variant: "destructive"
      });
      return false;
    }
  };

  const clearCart = async (): Promise<boolean> => {
    try {
      const response = await fetch('/api/cart', {
        method: 'DELETE',
        headers: getAuthHeaders()
      });

      if (response.ok) {
        const cartData = await response.json();
        setCart(cartData.cart);
        return true;
      } else {
        // If API call fails, just set local cart to empty
        setCart({
          id: 'empty-cart',
          sessionId: 'empty',
          items: [],
          subtotal: 0,
          tax: 0,
          shipping: 0,
          total: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
        return false;
      }
    } catch (error) {
      console.error('Error clearing cart:', error);
      // If API call fails, just set local cart to empty
      setCart({
        id: 'empty-cart',
        sessionId: 'empty',
        items: [],
        subtotal: 0,
        tax: 0,
        shipping: 0,
        total: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      return false;
    }
  };

  const refreshCart = async () => {
    try {
      await fetchCart();
    } catch (error) {
      console.error('Error refreshing cart:', error);
      // Don't throw the error - just log it
    }
  };

  useEffect(() => {
    fetchCart();
  }, [isAuthenticated]);

  const value: CartContextType = {
    cart,
    cartItemCount,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    refreshCart,
    isLoading
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
