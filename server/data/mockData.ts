import { Product, Category, Brand } from "@shared/api";

export const categories: Category[] = [
  {
    id: "1",
    name: "Gaming Headsets",
    slug: "gaming-headsets",
    description: "High-quality gaming headsets for immersive audio experience",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=300&h=200&fit=crop"
  },
  {
    id: "2", 
    name: "Gaming Mice",
    slug: "gaming-mice",
    description: "Precision gaming mice for competitive gameplay",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=200&fit=crop"
  },
  {
    id: "3",
    name: "Gaming Keyboards", 
    slug: "gaming-keyboards",
    description: "Mechanical gaming keyboards for fast response",
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300&h=200&fit=crop"
  },
  {
    id: "4",
    name: "Gaming Monitors",
    slug: "gaming-monitors", 
    description: "High refresh rate gaming monitors",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=200&fit=crop"
  },
  {
    id: "5",
    name: "Gaming Chairs",
    slug: "gaming-chairs",
    description: "Ergonomic gaming chairs for comfort",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop"
  }
];

export const brands: Brand[] = [
  {
    id: "1",
    name: "SteelSeries",
    slug: "steelseries",
    logo: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=100&h=100&fit=crop",
    description: "Premium gaming peripherals"
  },
  {
    id: "2", 
    name: "Razer",
    slug: "razer",
    logo: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=100&h=100&fit=crop",
    description: "For gamers by gamers"
  },
  {
    id: "3",
    name: "Logitech G",
    slug: "logitech-g", 
    logo: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=100&h=100&fit=crop",
    description: "Gaming gear that performs"
  },
  {
    id: "4",
    name: "HyperX",
    slug: "hyperx",
    logo: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=100&h=100&fit=crop", 
    description: "We're all gamers"
  }
];

export const products: Product[] = [
  {
    id: "1",
    name: "SteelSeries Arctis 7P",
    slug: "steelseries-arctis-7p",
    description: "Wireless gaming headset with premium audio drivers and crystal clear microphone. Designed for long gaming sessions with superior comfort.",
    shortDescription: "Premium wireless gaming headset",
    price: 159.99,
    originalPrice: 199.99,
    discount: 20,
    stock: 25,
    sku: "SS-ARC-7P-001",
    categoryId: "1",
    category: categories[0],
    brandId: "1", 
    brand: brands[0],
    images: [
      {
        id: "1",
        url: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&h=600&fit=crop",
        alt: "SteelSeries Arctis 7P Gaming Headset",
        isMain: true
      }
    ],
    specifications: [
      { name: "Connection", value: "2.4GHz Wireless" },
      { name: "Battery Life", value: "24 hours" },
      { name: "Driver", value: "40mm Neodymium" },
      { name: "Frequency Response", value: "20Hz - 20KHz" },
      { name: "Weight", value: "325g" }
    ],
    reviews: [],
    rating: 4.5,
    reviewCount: 128,
    tags: ["wireless", "gaming", "premium"],
    featured: true,
    trending: true,
    newArrival: false,
    createdAt: "2024-01-15T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "2",
    name: "Razer DeathAdder V3",
    slug: "razer-deathadder-v3",
    description: "Ergonomic gaming mouse with Focus Pro 30K sensor and ultra-lightweight design for competitive gaming.",
    shortDescription: "Ergonomic gaming mouse with 30K sensor",
    price: 89.99,
    originalPrice: 99.99,
    discount: 10,
    stock: 50,
    sku: "RZ-DA-V3-001",
    categoryId: "2",
    category: categories[1],
    brandId: "2",
    brand: brands[1],
    images: [
      {
        id: "2",
        url: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=600&fit=crop",
        alt: "Razer DeathAdder V3 Gaming Mouse",
        isMain: true
      }
    ],
    specifications: [
      { name: "Sensor", value: "Focus Pro 30K" },
      { name: "DPI", value: "30,000" },
      { name: "Polling Rate", value: "1000Hz" },
      { name: "Switches", value: "Razer Optical Mouse Switches Gen-3" },
      { name: "Weight", value: "59g" }
    ],
    reviews: [],
    rating: 4.7,
    reviewCount: 256,
    tags: ["lightweight", "competitive", "ergonomic"],
    featured: true,
    trending: false,
    newArrival: true,
    createdAt: "2024-01-10T00:00:00Z",
    updatedAt: "2024-01-10T00:00:00Z"
  },
  {
    id: "3",
    name: "Logitech G Pro X Mechanical",
    slug: "logitech-g-pro-x-mechanical",
    description: "Tenkeyless mechanical gaming keyboard with swappable switches and pro-grade durability.",
    shortDescription: "Tenkeyless mechanical gaming keyboard",
    price: 129.99,
    stock: 30,
    sku: "LG-GPX-MEC-001",
    categoryId: "3",
    category: categories[2],
    brandId: "3",
    brand: brands[2],
    images: [
      {
        id: "3",
        url: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&h=600&fit=crop",
        alt: "Logitech G Pro X Mechanical Keyboard",
        isMain: true
      }
    ],
    specifications: [
      { name: "Switch Type", value: "GX Blue Clicky" },
      { name: "Layout", value: "Tenkeyless" },
      { name: "Backlighting", value: "LIGHTSYNC RGB" },
      { name: "Key Rollover", value: "26-Key" },
      { name: "Cable", value: "1.8m Detachable" }
    ],
    reviews: [],
    rating: 4.6,
    reviewCount: 189,
    tags: ["mechanical", "tkl", "rgb"],
    featured: false,
    trending: true,
    newArrival: false,
    createdAt: "2024-01-05T00:00:00Z",
    updatedAt: "2024-01-05T00:00:00Z"
  },
  {
    id: "4",
    name: "ASUS ROG Swift PG279Q",
    slug: "asus-rog-swift-pg279q",
    description: "27-inch WQHD gaming monitor with 165Hz refresh rate and G-SYNC technology for smooth gameplay.",
    shortDescription: "27\" WQHD 165Hz Gaming Monitor",
    price: 599.99,
    originalPrice: 699.99,
    discount: 14,
    stock: 15,
    sku: "AS-ROG-PG279Q-001",
    categoryId: "4", 
    category: categories[3],
    brandId: "1",
    brand: brands[0],
    images: [
      {
        id: "4",
        url: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&h=600&fit=crop",
        alt: "ASUS ROG Swift Gaming Monitor",
        isMain: true
      }
    ],
    specifications: [
      { name: "Size", value: "27 inches" },
      { name: "Resolution", value: "2560 x 1440 (WQHD)" },
      { name: "Refresh Rate", value: "165Hz" },
      { name: "Response Time", value: "4ms GTG" },
      { name: "Panel Type", value: "IPS" }
    ],
    reviews: [],
    rating: 4.4,
    reviewCount: 89,
    tags: ["monitor", "165hz", "gsync"],
    featured: true,
    trending: false,
    newArrival: false,
    createdAt: "2023-12-20T00:00:00Z",
    updatedAt: "2023-12-20T00:00:00Z"
  },
  {
    id: "5",
    name: "HyperX Cloud Alpha",
    slug: "hyperx-cloud-alpha",
    description: "Professional gaming headset with dual chamber drivers for enhanced audio clarity and comfort.",
    shortDescription: "Professional gaming headset",
    price: 99.99,
    stock: 40,
    sku: "HX-CLD-ALP-001",
    categoryId: "1",
    category: categories[0],
    brandId: "4",
    brand: brands[3],
    images: [
      {
        id: "5", 
        url: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&h=600&fit=crop&sat=-50",
        alt: "HyperX Cloud Alpha Gaming Headset",
        isMain: true
      }
    ],
    specifications: [
      { name: "Driver", value: "50mm Dual Chamber" },
      { name: "Frequency Response", value: "13Hz - 27KHz" },
      { name: "Impedance", value: "65 Ohm" },
      { name: "Weight", value: "298g" },
      { name: "Cable Length", value: "1.3m + 2m extension" }
    ],
    reviews: [],
    rating: 4.3,
    reviewCount: 167,
    tags: ["wired", "comfortable", "professional"],
    featured: false,
    trending: false,
    newArrival: true,
    createdAt: "2024-01-12T00:00:00Z",
    updatedAt: "2024-01-12T00:00:00Z"
  },
  {
    id: "6",
    name: "Secretlab TITAN Evo 2022",
    slug: "secretlab-titan-evo-2022",
    description: "Premium gaming chair with superior ergonomics and build quality for extended gaming sessions.",
    shortDescription: "Premium ergonomic gaming chair",
    price: 519.99,
    stock: 8,
    sku: "SL-TIT-EVO-001",
    categoryId: "5",
    category: categories[4],
    brandId: "1",
    brand: brands[0],
    images: [
      {
        id: "6",
        url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=600&fit=crop",
        alt: "Secretlab TITAN Evo Gaming Chair",
        isMain: true
      }
    ],
    specifications: [
      { name: "Material", value: "NEO Hybrid Leatherette" },
      { name: "Weight Capacity", value: "130kg" },
      { name: "Height Range", value: "170cm - 190cm" },
      { name: "Armrests", value: "4D Adjustable" },
      { name: "Warranty", value: "5 Years" }
    ],
    reviews: [],
    rating: 4.8,
    reviewCount: 45,
    tags: ["chair", "ergonomic", "premium"],
    featured: true,
    trending: true,
    newArrival: false,
    createdAt: "2023-11-15T00:00:00Z",
    updatedAt: "2023-11-15T00:00:00Z"
  }
];
