import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { CartItem } from "@shared/api";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Plus, Minus, Trash2, ArrowLeft, Truck, Shield, CreditCard } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function CartPage() {
  const { cart, updateCartItem, removeFromCart, isLoading } = useCart();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [updatingItem, setUpdatingItem] = useState<string | null>(null);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const { elementRef: cartRef, isVisible: cartVisible } = useScrollAnimation();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login', {
        state: { from: location },
        replace: true
      });
    }
  }, [isAuthenticated, authLoading, navigate, location]);

  const updateQuantity = async (itemId: string, quantity: number) => {
    setUpdatingItem(itemId);
    await updateCartItem(itemId, quantity);
    setUpdatingItem(null);
  };

  const removeItem = async (itemId: string) => {
    setUpdatingItem(itemId);
    await removeFromCart(itemId);
    setUpdatingItem(null);
  };

  const applyPromoCode = () => {
    // Mock promo code application
    if (promoCode.toLowerCase() === 'save10') {
      setPromoApplied(true);
      // In a real app, this would update the cart with the discount
    }
  };

  const formatPrice = (price: number) => `$${price.toFixed(2)}`;

  if (authLoading || isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </Layout>
    );
  }

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h1 className="text-2xl font-bold mb-4">Sign In Required</h1>
          <p className="text-muted-foreground mb-8">Please sign in to view your cart and make purchases.</p>
          <Button asChild>
            <Link to="/login" state={{ from: location }}>Sign In</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
              <ShoppingCart className="w-12 h-12 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
            <p className="text-muted-foreground mb-8">
              Looks like you haven't added anything to your cart yet. Start shopping to fill it up!
            </p>
            <Button asChild size="lg">
              <Link to="/products">
                Start Shopping
              </Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" className="mb-4" asChild>
            <Link to="/products">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Link>
          </Button>
          <h1 className="text-3xl lg:text-4xl font-bold">Shopping Cart</h1>
          <p className="text-muted-foreground mt-2">
            {cart.items.length} {cart.items.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div ref={cartRef} className="lg:col-span-2 space-y-4">
            {cart.items.map((item: CartItem, index) => (
              <Card key={item.id} className={`card-interactive ${cartVisible ? `animate-slide-in-left stagger-${Math.min(index + 1, 6)}` : 'opacity-0'}`}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <img
                        src={item.product.images[0]?.url}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <Link 
                            to={`/product/${item.product.slug}`}
                            className="font-semibold text-lg hover:text-primary transition-colors"
                          >
                            {item.product.name}
                          </Link>
                          <p className="text-sm text-muted-foreground">
                            {item.product.brand.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            SKU: {item.product.sku}
                          </p>
                        </div>
                        
                        <div className="text-right">
                          <div className="font-semibold text-lg">
                            {formatPrice(item.price * item.quantity)}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {formatPrice(item.price)} each
                          </div>
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center border border-border rounded-lg">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1 || updatingItem === item.id}
                              className="hover-scale"
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="px-4 py-2 min-w-[3rem] text-center transition-all duration-300">
                              {updatingItem === item.id ? (
                                <div className="loading-spinner w-4 h-4 mx-auto"></div>
                              ) : (
                                item.quantity
                              )}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              disabled={item.quantity >= item.product.stock || updatingItem === item.id}
                              className="hover-scale"
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                          
                          <span className="text-sm text-muted-foreground">
                            {item.product.stock} available
                          </span>
                        </div>

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(item.id)}
                          disabled={updatingItem === item.id}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Promo Code */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Promo Code</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    disabled={promoApplied}
                  />
                  <Button 
                    variant="outline" 
                    onClick={applyPromoCode}
                    disabled={promoApplied || !promoCode}
                  >
                    Apply
                  </Button>
                </div>
                {promoApplied && (
                  <div className="flex items-center gap-2 text-green-600">
                    <span className="text-sm">✓ Promo code applied</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(cart.subtotal)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>
                    {cart.shipping === 0 ? (
                      <span className="text-green-600">Free</span>
                    ) : (
                      formatPrice(cart.shipping)
                    )}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>{formatPrice(cart.tax)}</span>
                </div>
                
                {promoApplied && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount (SAVE10)</span>
                    <span>-{formatPrice(cart.subtotal * 0.1)}</span>
                  </div>
                )}
                
                <Separator />
                
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>
                    {formatPrice(promoApplied ? cart.total - (cart.subtotal * 0.1) : cart.total)}
                  </span>
                </div>

                <Button size="lg" className="w-full btn-interactive hover-lift animate-glow">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Proceed to Checkout
                </Button>

                {/* Security Features */}
                <div className="grid grid-cols-2 gap-4 pt-4 text-center">
                  <div>
                    <Shield className="w-5 h-5 mx-auto mb-1 text-primary" />
                    <p className="text-xs text-muted-foreground">Secure Payment</p>
                  </div>
                  <div>
                    <Truck className="w-5 h-5 mx-auto mb-1 text-primary" />
                    <p className="text-xs text-muted-foreground">Free Shipping</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Methods */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">We Accept</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center gap-2">
                  <div className="w-12 h-8 bg-muted rounded flex items-center justify-center text-xs font-medium">
                    VISA
                  </div>
                  <div className="w-12 h-8 bg-muted rounded flex items-center justify-center text-xs font-medium">
                    MC
                  </div>
                  <div className="w-12 h-8 bg-muted rounded flex items-center justify-center text-xs font-medium">
                    AMEX
                  </div>
                  <div className="w-12 h-8 bg-muted rounded flex items-center justify-center text-xs font-medium">
                    PYPL
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div>
            <Shield className="w-8 h-8 mx-auto mb-3 text-primary" />
            <h3 className="font-semibold mb-2">Secure Shopping</h3>
            <p className="text-sm text-muted-foreground">
              Your payment information is protected with bank-level security
            </p>
          </div>
          
          <div>
            <Truck className="w-8 h-8 mx-auto mb-3 text-primary" />
            <h3 className="font-semibold mb-2">Fast Delivery</h3>
            <p className="text-sm text-muted-foreground">
              Free shipping on orders over $50. Express delivery available
            </p>
          </div>
          
          <div>
            <CreditCard className="w-8 h-8 mx-auto mb-3 text-primary" />
            <h3 className="font-semibold mb-2">Flexible Payment</h3>
            <p className="text-sm text-muted-foreground">
              Multiple payment options including buy now, pay later
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
