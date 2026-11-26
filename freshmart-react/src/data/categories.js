import { photo, IMG } from './products';

export const categories = [
  { name: 'Fruits', sub: 'Seasonal, juicy and hand-picked', image: photo(IMG['Red apples'], 600), tone: '#dbe8c3' },
  { name: 'Vegetables', sub: 'Farm-fresh greens, harvested daily', image: photo(IMG['Broccoli'], 600), tone: '#d3e6c8' },
  { name: 'Dairy', sub: 'Butter, cheese, curd and paneer', image: photo(IMG['Cheese'], 600), tone: '#efe6c8' },
  { name: 'Milk', sub: 'Farm, oat, almond and soy milk', image: photo(IMG['Full cream milk'], 600), tone: '#d3e2f1' },
  { name: 'Snacks', sub: 'Chips, nuts, cookies and chocolate', image: photo(IMG['Potato chips'], 600), tone: '#f3d5c8' },
  { name: 'Bakery', sub: 'Baked fresh every morning', image: photo(IMG['Sourdough'], 600), tone: '#efdcbf' },
  { name: 'Drinks', sub: 'Juices, teas and coolers', image: photo(IMG['Orange juice'], 600), tone: '#cfe6e2' },
];

// Hero slider: 7 slides, one per category
export const slides = [
  { key: 'Fruits', eyebrow: 'FROM SOIL TO PLATE', title: ['Sweet. Juicy.', 'Farm picked.'], cta: 'Shop fruits',
    text: 'Hand-picked apples, strawberries, mangoes and more, chosen for sweetness at the orchard and packed the same day.',
    theme: { bg: '#e4efd0', deep: '#1e5138', accent: '#5f8f2f' }, items: ['Red apples', 'Strawberries', 'Oranges', 'Bananas', 'Grapes', 'Mango'] },
  { key: 'Vegetables', eyebrow: 'GREEN & CRISP', title: ['Green. Crisp.', 'Straight from the farm.'], cta: 'Shop vegetables',
    text: 'Crunchy broccoli, tender spinach and juicy tomatoes harvested at dawn from partner farms, washed and packed with care.',
    theme: { bg: '#dcebd0', deep: '#1b4d2e', accent: '#3f8a3c' }, items: ['Broccoli', 'Carrots', 'Tomatoes', 'Spinach', 'Sweet corn', 'Capsicum'] },
  { key: 'Dairy', eyebrow: 'CREAMY & PURE', title: ['Creamy. Pure.', 'Dairy delight.'], cta: 'Shop dairy',
    text: 'Butter, cheese, paneer and curd from small dairy farms, kept in a cold chain all the way to your fridge.',
    theme: { bg: '#f3ecd6', deep: '#5a4a1a', accent: '#b8962e' }, items: ['Cheese', 'Butter', 'Eggs', 'Yogurt', 'Paneer', 'Ice cream'] },
  { key: 'Milk', eyebrow: 'MOOOVE TO FRESH', title: ['Smooth. Cold.', 'Milk morning.'], cta: 'Shop milk',
    text: 'Creamy farm milk plus oat, almond and soy for every diet and every cup of coffee, delivered chilled and early.',
    theme: { bg: '#e3edf7', deep: '#1c3f66', accent: '#3b78b5' }, items: ['Full cream milk', 'Almond milk', 'Oat milk', 'Soy milk', 'Chocolate milk', 'Buttermilk'] },
  { key: 'Snacks', eyebrow: 'SNACK O’CLOCK', title: ['Crunchy. Tasty.', 'Snack time.'], cta: 'Shop snacks',
    text: 'Crunchy chips, roasted nuts, oat cookies and dark chocolate for movie nights, tiffin boxes and midnight cravings.',
    theme: { bg: '#fbe4d8', deep: '#7a2514', accent: '#d4492f' }, items: ['Potato chips', 'Popcorn', 'Nachos', 'Mixed nuts', 'Dark chocolate', 'Oat cookies'] },
  { key: 'Bakery', eyebrow: 'BAKED THIS MORNING', title: ['Warm. Golden.', 'Fresh baked.'], cta: 'Shop bakery',
    text: 'Sourdough, croissants, bagels and cookies baked in small batches every morning and delivered before breakfast.',
    theme: { bg: '#f6e4cc', deep: '#6a3f12', accent: '#c9822b' }, items: ['Sourdough', 'Croissant', 'Baguette', 'Bagels', 'Cupcakes', 'Cookies'] },
  { key: 'Drinks', eyebrow: 'SIP SOMETHING FRESH', title: ['Chilled. Zesty.', 'Cold pressed.'], cta: 'Shop drinks',
    text: 'Cold-pressed juices, coconut water, iced teas and coolers made with real fruit and very little sugar.',
    theme: { bg: '#d7ece8', deep: '#0f4f4a', accent: '#2a9d8f' }, items: ['Orange juice', 'Cola cooler', 'Green tea', 'Cold coffee', 'Coconut water', 'Lemonade'] },
];