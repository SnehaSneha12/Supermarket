/* Real 3D-rendered food images that live in public/images/3d/ (they always load: no internet needed) */
export const R3D = ['apple', 'orange', 'lemon', 'strawberry', 'tomato', 'banana', 'carrot', 'berry', 'avocado', 'milk', 'cheese', 'cookie', 'donut', 'bread', 'leaf'];
export const render3d = (kind) => (R3D.includes(kind) ? `/images/3d/${kind}.png` : null);

/* which 3D image stands in for a product when its photo cannot load */
const MAP = [
  ['apple', 'apple'], ['straw', 'strawberry'], ['orange', 'orange'], ['mango', 'orange'], ['banana', 'banana'], ['grape', 'berry'], ['berr', 'berry'],
  ['lemon', 'lemon'], ['carrot', 'carrot'], ['tomato', 'tomato'], ['avocado', 'avocado'], ['milk', 'milk'], ['curd', 'milk'], ['yogurt', 'milk'],
  ['cheese', 'cheese'], ['butter', 'cheese'], ['paneer', 'cheese'], ['egg', 'lemon'], ['ice cream', 'strawberry'],
  ['sourdough', 'bread'], ['bread', 'bread'], ['baguette', 'bread'], ['bagel', 'donut'], ['donut', 'donut'], ['cupcake', 'donut'], ['croissant', 'bread'],
  ['cookie', 'cookie'], ['chocolate', 'cookie'], ['chips', 'cookie'], ['popcorn', 'cookie'], ['nacho', 'cookie'], ['nut', 'cookie'], ['namkeen', 'cookie'],
  ['juice', 'orange'], ['lemonade', 'lemon'], ['coconut', 'lemon'], ['tea', 'leaf'], ['coffee', 'cookie'], ['cola', 'orange'], ['water', 'lemon'],
];
export const fallbackKind = (name = '') => {
  const n = name.toLowerCase();
  for (const [k, v] of MAP) if (n.includes(k)) return v;
  return 'leaf';
};