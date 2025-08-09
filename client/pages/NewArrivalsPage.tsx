import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Product, ProductsResponse } from "@shared/api";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { ShoppingCart, Star, Grid, List, Sparkles } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function NewArrivalsPage() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    fetchNewArrivals();
  }, [currentPage, sortBy, sortDirection]);

  const fetchNewArrivals = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('newArrival', 'true');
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
      console.error('Error fetching new arrivals:', error);
    } finally {
      setLoading(false);
    }
  };



  const formatPrice = (price: number) => `$${price.toFixed(2)}`;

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
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4 hover-scale animate-glow">
            <Sparkles className="w-4 h-4 animate-bounce" />
            <span className="text-sm font-medium">Latest Arrivals</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 gradient-text">
            New Arrivals
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up stagger-1">
            Discover the latest gaming gear that just landed in our store. Get them before they're gone!
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4 mb-8">
          <div className="text-muted-foreground">
            Showing {products.length} of {totalProducts} new products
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
                  <SelectItem value="createdAt">Newest</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="price">Price</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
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
            <p className="text-lg text-muted-foreground">No new arrivals found.</p>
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
                <Card key={product.id} className={`group overflow-hidden border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 card-interactive animate-fade-in-scale stagger-${Math.min(index + 1, 6)}`}>
                  <CardContent className={`p-0 ${viewMode === 'list' ? 'flex' : ''}`}>
                    <div className={`relative overflow-hidden ${
                      viewMode === 'list' ? 'w-48 h-48' : 'aspect-square'
                    }`}>
                      <Link to={`/product/${product.slug}`}>
                        <img
                          src={product.images[0]?.url}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </Link>

                      <Badge className="absolute top-3 left-3 bg-green-600 animate-bounce">
                        ✨ New
                      </Badge>
                      
                      {product.discount && (
                        <Badge className="absolute top-3 right-3 bg-primary">
                          -{product.discount}%
                        </Badge>
                      )}
                      
                      {product.stock < 5 && product.stock > 0 && (
                        <Badge variant="destructive" className="absolute bottom-3 left-3">
                          Only {product.stock} left
                        </Badge>
                      )}
                      
                      {product.stock === 0 && (
                        <Badge variant="secondary" className="absolute bottom-3 left-3">
                          Out of Stock
                        </Badge>
                      )}
                    </div>
                    
                    <div className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                      <div className="flex items-center gap-2 mb-2">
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
                        <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {product.name}
                        </h3>
                      </Link>
                      
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {product.shortDescription}
                      </p>
                      
                      <div className="flex items-center justify-between">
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
                          className="shrink-0 btn-interactive hover-scale group"
                        >
                          <ShoppingCart className="w-4 h-4 mr-2 transition-transform group-hover:rotate-12" />
                          Add to Cart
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

        {/* Newsletter CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-4">Never Miss New Arrivals</h2>
          <p className="text-muted-foreground mb-6">
            Be the first to know when we get new gaming gear in stock
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground"
            />
            <Button size="lg" className="px-8">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
