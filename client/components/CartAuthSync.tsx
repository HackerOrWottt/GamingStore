import { useEffect, useRef } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';

export function CartAuthSync() {
  const { isAuthenticated, user } = useAuth();
  const { refreshCart } = useCart();
  const previousAuthState = useRef<boolean | null>(null);

  useEffect(() => {
    // Only refresh cart when authentication state actually changes
    if (previousAuthState.current !== null && previousAuthState.current !== isAuthenticated) {
      if (isAuthenticated && user) {
        // User logged in - fetch their cart
        refreshCart().catch(error => {
          console.error('Failed to refresh cart on login:', error);
        });
      }
      // When user logs out, useCart hook already handles setting empty cart
    }

    previousAuthState.current = isAuthenticated;
  }, [isAuthenticated, user?.id, refreshCart]);

  // This component doesn't render anything
  return null;
}
