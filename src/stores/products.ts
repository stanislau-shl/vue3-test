import { defineStore } from 'pinia'

export type Product = {
  id: number
  name: string
  category: string
  price: number
  shortDescription: string
  description: string
  inStock: boolean
  image: string
}

const catalog: Product[] = [
  {
    id: 1,
    name: 'Aurora Wireless Headphones',
    category: 'Audio',
    price: 129.99,
    shortDescription: 'Lightweight headphones with active noise canceling.',
    description:
      'Balanced sound profile, 30-hour battery life, and fast USB-C charging. Includes a hard-shell travel case.',
    inStock: true,
    image: '/product-placeholder.svg',
  },
  {
    id: 2,
    name: 'Nordic Smart Kettle',
    category: 'Kitchen',
    price: 79.0,
    shortDescription: 'Temperature presets and a quiet boil mode.',
    description:
      'Stainless steel kettle with keep-warm mode, LED temperature ring, and 1.5L capacity for daily brews.',
    inStock: true,
    image: '/product-placeholder.svg',
  },
  {
    id: 3,
    name: 'Trailblazer Hiking Backpack',
    category: 'Outdoors',
    price: 149.5,
    shortDescription: 'Comfort-fit 28L pack with ventilated back panel.',
    description:
      'Hydration-ready with waterproof lining, multiple compartments, and adjustable chest strap for long hikes.',
    inStock: false,
    image: '/product-placeholder.svg',
  },
  {
    id: 4,
    name: 'Helio Desk Lamp',
    category: 'Home office',
    price: 59.0,
    shortDescription: 'Warm-to-cool lighting with touch controls.',
    description:
      'Aluminum lamp with 5 brightness levels, USB charging port, and a flexible hinge for precise positioning.',
    inStock: true,
    image: '/product-placeholder.svg',
  },
  {
    id: 5,
    name: 'Vista Fitness Tracker',
    category: 'Fitness',
    price: 99.0,
    shortDescription: 'Sleep tracking, heart rate, and 5-day battery.',
    description:
      'Water-resistant band with customizable goals, real-time stats, and a companion app dashboard.',
    inStock: true,
    image: '/product-placeholder.svg',
  },
  {
    id: 6,
    name: 'Evergreen Ceramic Planter',
    category: 'Decor',
    price: 34.0,
    shortDescription: 'Minimalist planter with drainage system.',
    description:
      'Matte ceramic finish, included tray, and size ideal for indoor herbs and small plants.',
    inStock: false,
    image: '/product-placeholder.svg',
  },
]

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: catalog,
  }),
  getters: {
    productById: (state) => (id: number) =>
      state.products.find((product) => product.id === id),
  },
})
