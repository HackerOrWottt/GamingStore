import { RequestHandler } from "express";
import { ProductsResponse, ProductQuery, Product } from "@shared/api";
import { products, categories, brands } from "../data/mockData";

export const getProducts: RequestHandler = (req, res) => {
  try {
    const query = req.query as Record<string, string>;
    
    // Parse query parameters
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 12;
    const category = query.category;
    const brand = query.brand;
    const search = query.search;
    const featured = query.featured === 'true';
    const trending = query.trending === 'true';
    const newArrival = query.newArrival === 'true';
    const minPrice = query.minPrice ? parseFloat(query.minPrice) : undefined;
    const maxPrice = query.maxPrice ? parseFloat(query.maxPrice) : undefined;
    const inStock = query.inStock === 'true';
    const sortField = query.sortField as 'name' | 'price' | 'rating' | 'createdAt' || 'name';
    const sortDirection = query.sortDirection as 'asc' | 'desc' || 'asc';

    // Filter products
    let filteredProducts = [...products];

    if (category) {
      filteredProducts = filteredProducts.filter(p => p.category.slug === category);
    }

    if (brand) {
      filteredProducts = filteredProducts.filter(p => p.brand.slug === brand);
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filteredProducts = filteredProducts.filter(p => 
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower) ||
        p.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }

    if (featured) {
      filteredProducts = filteredProducts.filter(p => p.featured);
    }

    if (trending) {
      filteredProducts = filteredProducts.filter(p => p.trending);
    }

    if (newArrival) {
      filteredProducts = filteredProducts.filter(p => p.newArrival);
    }

    if (minPrice !== undefined) {
      filteredProducts = filteredProducts.filter(p => p.price >= minPrice);
    }

    if (maxPrice !== undefined) {
      filteredProducts = filteredProducts.filter(p => p.price <= maxPrice);
    }

    if (inStock) {
      filteredProducts = filteredProducts.filter(p => p.stock > 0);
    }

    // Sort products
    filteredProducts.sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (sortField) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'price':
          aValue = a.price;
          bValue = b.price;
          break;
        case 'rating':
          aValue = a.rating;
          bValue = b.rating;
          break;
        case 'createdAt':
          aValue = new Date(a.createdAt);
          bValue = new Date(b.createdAt);
          break;
        default:
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    // Paginate
    const total = filteredProducts.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    const response: ProductsResponse = {
      products: paginatedProducts,
      total,
      page,
      limit,
      totalPages
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

export const getProduct: RequestHandler = (req, res) => {
  try {
    const { id } = req.params;
    const product = products.find(p => p.id === id || p.slug === id);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
};

export const getFeaturedProducts: RequestHandler = (req, res) => {
  try {
    const limit = parseInt(req.query.limit as string) || 6;
    const featuredProducts = products
      .filter(p => p.featured)
      .slice(0, limit);

    res.json(featuredProducts);
  } catch (error) {
    console.error('Error fetching featured products:', error);
    res.status(500).json({ error: 'Failed to fetch featured products' });
  }
};

export const getTrendingProducts: RequestHandler = (req, res) => {
  try {
    const limit = parseInt(req.query.limit as string) || 6;
    const trendingProducts = products
      .filter(p => p.trending)
      .slice(0, limit);

    res.json(trendingProducts);
  } catch (error) {
    console.error('Error fetching trending products:', error);
    res.status(500).json({ error: 'Failed to fetch trending products' });
  }
};
