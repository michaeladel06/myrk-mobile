import { PromoBannerData } from '../types/product';

export const PROMO_BANNERS: PromoBannerData[] = [
  {
    id: 'banner-spring',
    label: 'New In',
    title: 'Spring Essentials',
    description: 'Breathable organic linen and effortless silhouettes.',
    ctaText: 'Shop Now',
    image: require('../../assets/images/panner.jpg'),
    targetCategory: 'Dresses',
    gender: 'women',
  },
  {
    id: 'banner-tailoring',
    label: 'Editorial',
    title: 'Modern Tailoring',
    description: 'Structured coats and refined everyday trousers.',
    ctaText: 'Explore',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
    targetCategory: 'Shirts',
    gender: 'men',
  },
  {
    id: 'banner-atelier',
    label: 'Limited Drop',
    title: 'Atelier Botanical',
    description: 'Earth-toned capsule crafted from recycled silk & wool.',
    ctaText: 'Shop Capsule',
    image:
      'https://images.unsplash.com/photo-1483985988635-767283575b82?auto=format&fit=crop&w=900&q=80',
    targetCategory: 'All',
    gender: 'women',
  },
];
