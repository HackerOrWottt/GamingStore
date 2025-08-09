import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Product, Category } from "@shared/api";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Star, ArrowRight, Zap, Shield, Truck, Filter } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import AuthPrompt from "@/components/AuthPrompt";

export default function Index() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [featuredRes, trendingRes, categoriesRes] = await Promise.all([
        fetch("/api/products/featured?limit=8"),
        fetch("/api/products/trending?limit=8"),
        fetch("/api/categories")
      ]);

      const [featured, trending, categoriesData] = await Promise.all([
        featuredRes.json(),
        trendingRes.json(),
        categoriesRes.json()
      ]);

      setFeaturedProducts(featured);
      setTrendingProducts(trending);
      setCategories(categoriesData.categories);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number) => `$${price.toFixed(2)}`;

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Welcome Banner */}
      <section className="bg-gradient-to-r from-primary via-red-600 to-orange-500 text-white">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-center lg:text-left">
              <div className="text-2xl">🎮</div>
              <div>
                <div className="text-xl font-bold">{getGreeting()}, Gamer!</div>
                <div className="text-white/90">Welcome to Gaming Store App - Your ultimate gaming destination</div>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>Live Support</span>
              </div>
              <div className="flex items-center gap-2">
                <span>🚚</span>
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center gap-2">
                <span>⚡</span>
                <span>Fast Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Announcements */}
      <section className="bg-muted/50 border-y border-border">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-primary">
              <span>🔥</span>
              <span className="font-medium">Limited Time: 20% OFF Gaming Headsets</span>
            </div>
            <div className="hidden md:block w-px h-4 bg-border"></div>
            <div className="hidden md:flex items-center gap-2 text-green-600">
              <span>🆕</span>
              <span>New RTX 4090 Graphics Cards in Stock!</span>
            </div>
            <div className="hidden lg:block w-px h-4 bg-border"></div>
            <div className="hidden lg:flex items-center gap-2 text-blue-600">
              <span>⭐</span>
              <span>Join Gaming Store App Plus for Exclusive Deals</span>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary">
        <div className="container mx-auto px-4 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-2 w-fit">
                  <Zap className="w-4 h-4 mr-2" />
                  Gaming Collection 2024
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Level Up Your
                  <span className="text-primary block">Gaming Setup</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-md">
                  Discover premium gaming gear designed for champions. From pro-grade headsets to ergonomic chairs.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8" asChild>
                  <Link to="/products">
                    Shop Now
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8" asChild>
                  <Link to="/products">
                    View Categories
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <Shield className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">2 Year Warranty</p>
                </div>
                <div className="text-center">
                  <Truck className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Free Shipping</p>
                </div>
                <div className="text-center">
                  <Star className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Top Rated</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-card rounded-3xl p-8 border border-border">
                <img
                  src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=400&fit=crop"
                  alt="Gaming Setup"
                  className="w-full h-80 object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Shop by Category</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find everything you need to build the ultimate gaming setup
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.slug}`}
                className="group"
              >
                <Card className="overflow-hidden border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                  <CardContent className="p-0">
                    <div className="aspect-square relative overflow-hidden">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-white font-semibold text-lg leading-tight">
                          {category.name}
                        </h3>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <ArrowRight className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-4">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-2">Featured Products</h2>
              <p className="text-lg text-muted-foreground">Hand-picked gaming gear for professionals</p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/products">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 8).map((product) => (
              <Card key={product.id} className="group overflow-hidden border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-0">
                  <Link to={`/product/${product.slug}`} className="block">
                    <div className="aspect-square relative overflow-hidden">
                      <img
                        src={product.images[0]?.url}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.discount && (
                        <Badge className="absolute top-3 left-3 bg-primary">
                          -{product.discount}%
                        </Badge>
                      )}
                    </div>
                  </Link>

                  <div className="p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-muted-foreground"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">({product.reviewCount})</span>
                    </div>

                    <Link to={`/product/${product.slug}`}>
                      <h3 className="font-semibold text-base mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {product.name}
                      </h3>
                    </Link>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold">{formatPrice(product.price)}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            {formatPrice(product.originalPrice)}
                          </span>
                        )}
                      </div>
                      <Button
                        size="sm"
                        onClick={() => addToCart(product.id)}
                        className="w-full"
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              🔥 Trending Now
            </h2>
            <p className="text-lg text-muted-foreground">What gamers are buying this week</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {trendingProducts.slice(0, 6).map((product) => (
              <Link key={product.id} to={`/product/${product.slug}`}>
                <Card className="group overflow-hidden border-border hover:border-primary/50 transition-all duration-300 cursor-pointer">
                  <CardContent className="p-3">
                    <div className="aspect-square relative overflow-hidden rounded-lg mb-3">
                      <img
                        src={product.images[0]?.url}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <h4 className="font-medium text-sm mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </h4>

                    <div className="text-sm font-bold">
                      {formatPrice(product.price)}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Authentication Prompt for Non-authenticated Users */}
      {!isAuthenticated && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <AuthPrompt
              title="Ready to Start Shopping?"
              description="Create an account to add items to your cart, track orders, and get exclusive deals on gaming gear."
              className="max-w-2xl mx-auto"
            />
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Stay in the Game
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get exclusive deals, new product launches, and gaming tips delivered to your inbox
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary"
            />
            <Button size="lg" className="px-8">
              ✨ Subscribe
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
