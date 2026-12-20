import { CategoryItemData } from '../types/product';

export const CATEGORIES: CategoryItemData[] = [
  // Women Categories
  {
    id: 'w-dresses',
    name: 'Dresses',
    slug: 'Dresses',
    gender: 'women',
    image: require('../../assets/images/dresses.jpg'),
  },
  {
    id: 'w-tops',
    name: 'Tops',
    slug: 'Tops',
    gender: 'women',
    image: require('../../assets/images/tops.jpg'),
  },
  {
    id: 'w-shoes',
    name: 'Shoes',
    slug: 'Shoes',
    gender: 'women',
    image: require('../../assets/images/shoes.jpg'),
  },
  {
    id: 'w-beauty',
    name: 'Beauty',
    slug: 'Beauty',
    gender: 'women',
    image: require('../../assets/images/beauty.jpg'),
  },
  {
    id: 'w-accessories',
    name: 'Accessories',
    slug: 'Accessories',
    gender: 'women',
    image: require('../../assets/images/accessories.jpg'),
  },

  // Men Categories
  {
    id: 'm-tshirts',
    name: 'T-Shirts',
    slug: 'T-Shirts',
    gender: 'men',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'm-shirts',
    name: 'Shirts',
    slug: 'Shirts',
    gender: 'men',
    image:
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'm-pants',
    name: 'Pants',
    slug: 'Pants',
    gender: 'men',
    image:
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'm-shoes',
    name: 'Shoes',
    slug: 'Shoes',
    gender: 'men',
    image:
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'm-accessories',
    name: 'Accessories',
    slug: 'Accessories',
    gender: 'men',
    image:
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=400&q=80',
  },
];

export const FILTER_CHIPS_BY_GENDER = {
  women: ['All', 'Dresses', 'Tops', 'Shoes', 'Beauty', 'Accessories'],
  men: ['All', 'T-Shirts', 'Shirts', 'Pants', 'Shoes', 'Accessories'],
} as const;
