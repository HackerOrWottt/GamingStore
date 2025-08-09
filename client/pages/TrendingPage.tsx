import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Product, ProductsResponse } from "@shared/api";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { ShoppingCart, Star, Grid, List, TrendingUp, Flame, Eye, Users } from "lucide-react";
import { useCart } from "@/hooks/useCart";

export default function TrendingPage() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState("rating");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    fetchTrending();
  }, [currentPage, sortBy, sortDirection]);

  const fetchTrending = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('trending', 'true');
      params.set('page', currentPage.toString());
      params.set('limit', '12');
      params.set('sortField', sortBy);
      params.set('sortDirection', sortDirection);

      const response = await fetch(`/api/products?${params}`);
      const productsData: ProductsResponse = await response.json();
      
      setProducts(productsData.products);
      setTotalProducts(productsData.total);
      setTotalPages(productsData.totalPages);
    } catch (error) {
      console.error('Error fetching trending products:', error);
    } finally {
      setLoading(false);
    }
  };



  const formatPrice = (price: number) => `$${price.toFixed(2)}`;

  // Mock trending stats
  const getTrendingRank = (index: number) => index + 1;
  const getTrendingPercent = (rating: number) => Math.round((rating / 5) * 100);

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500/10 to-red-500/10 text-orange-500 px-4 py-2 rounded-full mb-4">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">What's Hot</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              Trending Products
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover what gamers are buying right now. These products are flying off our shelves!
          </p>
        </div>

        {/* Trending Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="text-center p-6">
            <Flame className="w-8 h-8 mx-auto mb-2 text-orange-500" />
            <div className="text-2xl font-bold">24</div>
            <div className="text-sm text-muted-foreground">Hot Products</div>
          </Card>
          <Card className="text-center p-6">
            <Eye className="w-8 h-8 mx-auto mb-2 text-blue-500" />
            <div className="text-2xl font-bold">12.5K</div>
            <div className="text-sm text-muted-foreground">Views Today</div>
          </Card>
          <Card className="text-center p-6">
            <Users className="w-8 h-8 mx-auto mb-2 text-green-500" />
            <div className="text-2xl font-bold">2.1K</div>
            <div className="text-sm text-muted-foreground">Active Buyers</div>
          </Card>
          <Card className="text-center p-6">
            <TrendingUp className="w-8 h-8 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold">+145%</div>
            <div className="text-sm text-muted-foreground">Sales Growth</div>
          </Card>
        </div>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4 mb-8">
          <div className="text-muted-foreground">
            Showing {products.length} of {totalProducts} trending products
          </div>

          <div className="flex items-center gap-4">
            {/* Sort */}
            <div className="flex items-center gap-2">
              <Label className="text-sm">Sort by:</Label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Popularity</SelectItem>
                  <SelectItem value="price">Price</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="createdAt">Newest</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortDirection} onValueChange={(value: "asc" | "desc") => setSortDirection(value)}>
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="desc">↓</SelectItem>
                  <SelectItem value="asc">↑</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* View Mode */}
            <div className="flex items-center gap-1 border border-border rounded-lg p-1">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Products Grid/List */}
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">No trending products found.</p>
            <Button variant="outline" asChild className="mt-4">
              <Link to="/products">Browse All Products</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'grid-cols-1'
            }`}>
              {products.map((product, index) => (
                <Card key={product.id} className="group overflow-hidden border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 relative">
                  <CardContent className={`p-0 ${viewMode === 'list' ? 'flex' : ''}`}>
                    <div className={`relative overflow-hidden ${
                      viewMode === 'list' ? 'w-48 h-48' : 'aspect-square'
                    }`}>
                      <Link to={`/product/${product.slug}`}>
                        <img
                          src={product.images[0]?.url}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </Link>
                      
                      {/* Trending Rank Badge */}
                      <Badge className="absolute top-3 left-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold">
                        #{getTrendingRank(index)}
                      </Badge>
                      
                      {/* Hot Badge */}
                      {index < 3 && (
                        <Badge className="absolute top-3 right-3 bg-red-600 animate-pulse">
                          🔥 HOT
                        </Badge>
                      )}
                      
                      {product.discount && (
                        <Badge className="absolute bottom-3 right-3 bg-green-600">
                          -{product.discount}% OFF
                        </Badge>
                      )}
                      
                      {product.stock < 5 && product.stock > 0 && (
                        <Badge variant="destructive" className="absolute bottom-3 left-3">
                          Only {product.stock} left
                        </Badge>
                      )}
                      
                      {product.stock === 0 && (
                        <Badge variant="secondary" className="absolute bottom-3 left-3">
                          Sold Out
                        </Badge>
                      )}
                    </div>
                    
                    <div className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                      <div className="flex items-center justify-between mb-2">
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
                        
                        {/* Trending Indicator */}
                        <div className="flex items-center gap-1 text-xs text-orange-500">
                          <TrendingUp className="w-3 h-3" />
                          <span>+{getTrendingPercent(product.rating)}%</span>
                        </div>
                      </div>
                      
                      <Link to={`/product/${product.slug}`}>
                        <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {product.name}
                        </h3>
                      </Link>
                      
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {product.shortDescription}
                      </p>
                      
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xl font-bold">{formatPrice(product.price)}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              {formatPrice(product.originalPrice)}
                            </span>
                          )}
                        </div>
                        
                        <Button 
                          size="sm" 
                          disabled={product.stock === 0}
                          onClick={() => addToCart(product.id)}
                          className="w-full"
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          {product.stock === 0 ? 'Sold Out' : 'Add to Cart'}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                <Button
                  variant="outline"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  Previous
                </Button>
                
                {[...Array(totalPages)].map((_, i) => {
                  const page = i + 1;
                  if (page === currentPage || Math.abs(page - currentPage) <= 2) {
                    return (
                      <Button
                        key={page}
                        variant={page === currentPage ? "default" : "outline"}
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </Button>
                    );
                  }
                  return null;
                })}
                
                <Button
                  variant="outline"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}

        {/* Trending Alert CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-2xl p-8">
          <TrendingUp className="w-12 h-12 mx-auto mb-4 text-orange-500" />
          <h2 className="text-2xl font-bold mb-4">Stay Ahead of the Trend</h2>
          <p className="text-muted-foreground mb-6">
            Get notified when products start trending and be among the first to get them
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground"
            />
            <Button size="lg" className="px-8 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
              Get Trend Alerts
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
