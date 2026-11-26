export const photo = (id, w = 600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// Every photo id lives here. If one looks wrong, change it in this one place.
export const IMG = {
  'Red apples': 'photo-1560806887-1e4cd0b6cbd6', 'Strawberries': 'photo-1464965911861-746a04b4bca6', 'Oranges': 'photo-1547514701-42782101795e',
  'Bananas': 'photo-1571771894821-ce9b6c11b08e', 'Grapes': 'photo-1537640538966-79f369143f8f', 'Mango': 'photo-1553279768-865429fa0078',
  'Avocado': 'photo-1523049673857-eb18f1d7b578', 'Blueberries': 'photo-1498557850523-fd3d118b962e',
  'Broccoli': 'photo-1459411621453-7b03977f4bfc', 'Carrots': 'photo-1445282768818-728615cc910a', 'Tomatoes': 'photo-1592924357228-91a4daadcfea',
  'Spinach': 'photo-1576045057995-568f588f82fb', 'Sweet corn': 'photo-1551754655-cd27e38d2076', 'Capsicum': 'photo-1563565375-f3fdfdbefa83',
  'Cheese': 'photo-1486297678162-eb2a19b0a32d', 'Butter': 'photo-1589985270826-4b7bb135bc9d', 'Eggs': 'photo-1582722872445-44dc5f7e3c8f',
  'Yogurt': 'photo-1488477181946-6428a0291777', 'Paneer': 'photo-1631452180519-c014fe946bc7', 'Ice cream': 'photo-1497034825429-c343d7c6a68f',
  'Sourdough': 'photo-1509440159596-0249088772ff', 'Croissant': 'photo-1555507036-ab1f4038808a', 'Baguette': 'photo-1549931319-a545dcf3bc73',
  'Bagels': 'photo-1585445490387-f47934b73b54', 'Cupcakes': 'photo-1587668178277-295251f900ce', 'Cookies': 'photo-1499636136210-6f4ee915583e',
  'Orange juice': 'photo-1600271886742-f049cd451bba', 'Cola cooler': 'photo-1622483767028-3f66f32aef97', 'Green tea': 'photo-1556679343-c7306c1976bc',
  'Cold coffee': 'photo-1461023058943-07fcbe16d735', 'Coconut water': 'photo-1536657464919-892534f60d6e', 'Lemonade': 'photo-1621263764928-df1444c5e859',
  'Full cream milk': 'photo-1563636619-e9143da7973b', 'Almond milk': 'photo-1600788907416-456578634209', 'Oat milk': 'photo-1620189507195-68309c04c4d0',
  'Soy milk': 'photo-1600788886242-5c96aabe3757', 'Chocolate milk': 'photo-1553787499-6f9133860278', 'Buttermilk': 'photo-1571212515416-fef01fc43637',
  'Potato chips': 'photo-1566478989037-eec170784d0b', 'Popcorn': 'photo-1578849278619-e73505e9610f', 'Nachos': 'photo-1513456852971-30c0b8199d4d',
  'Mixed nuts': 'photo-1599599810769-bcde5a160d32', 'Dark chocolate': 'photo-1511381939415-e44015466834', 'Oat cookies': 'photo-1499636136210-6f4ee915583e',
};

export const salePrice = (p) => (p.off ? Math.round((p.price * (100 - p.off)) / 100) : p.price);

const P = (id, name, detail, price, off, category, img, desc) =>
  ({ id, name, detail, price, off, category, rating: 4.8, desc, image: photo(IMG[img], 600) });

export const products = [
  P(1, 'Avocado', 'Ripe & creamy · 2 pcs', 119, 15, 'Fruits', 'Avocado', 'Buttery, ripe and ready to eat. Great on toast or in salads.'),
  P(2, 'Fresh strawberries', 'Sweet farm berries · 250 g', 149, 20, 'Fruits', 'Strawberries', 'Sweet, red and juicy. Wonderful with cream or in smoothies.'),
  P(3, 'Blueberries', 'Antioxidant rich · 125 g', 179, 0, 'Fruits', 'Blueberries', 'Plump berries packed with antioxidants for breakfast bowls.'),
  P(4, 'Green broccoli', 'Farm picked · 1 pc', 69, 0, 'Vegetables', 'Broccoli', 'Crisp florets full of fibre. Steam, stir-fry or roast.'),
  P(5, 'Organic carrots', 'Crunchy & sweet · 500 g', 49, 0, 'Vegetables', 'Carrots', 'Sweet and crunchy, grown without synthetic pesticides.'),
  P(6, 'Cheddar cheese', 'Aged & creamy · 200 g', 189, 10, 'Dairy', 'Cheese', 'Sharp, creamy cheddar for sandwiches, pasta and snacking.'),
  P(7, 'Fresh paneer', 'Soft & fresh · 250 g', 99, 0, 'Dairy', 'Paneer', 'Soft, fresh paneer made daily from full cream milk.'),
  P(8, 'Sourdough bread', 'Freshly baked · 1 loaf', 129, 12, 'Bakery', 'Sourdough', 'Slow-fermented, crusty outside and soft inside.'),
  P(9, 'Butter croissant', 'Flaky & golden · 2 pcs', 89, 0, 'Bakery', 'Croissant', 'Buttery, flaky layers baked fresh every morning.'),
  P(10, 'Orange juice', 'Cold pressed · 500 ml', 99, 10, 'Drinks', 'Orange juice', 'Cold-pressed from real oranges with no added sugar.'),
  P(11, 'Coconut water', 'Tender coconut · 300 ml', 55, 0, 'Drinks', 'Coconut water', 'Naturally sweet and refreshing, full of electrolytes.'),
  P(12, 'Full cream milk', 'Farm fresh · 1 litre', 68, 0, 'Milk', 'Full cream milk', 'Rich, creamy farm milk delivered chilled every morning.'),
  P(13, 'Almond milk', 'Plant based · 1 litre', 159, 25, 'Milk', 'Almond milk', 'Smooth, lightly nutty and lactose-free.'),
  P(14, 'Oat milk', 'Barista style · 1 litre', 189, 20, 'Milk', 'Oat milk', 'Creamy plant milk that froths well for coffee.'),
  P(15, 'Potato chips', 'Classic salted · 150 g', 50, 15, 'Snacks', 'Potato chips', 'Thin, crispy and lightly salted for any-time snacking.'),
  P(16, 'Butter popcorn', 'Ready to eat · 100 g', 60, 0, 'Snacks', 'Popcorn', 'Light, buttery and freshly popped for movie nights.'),
  P(17, 'Mixed nuts', 'Roasted · 250 g', 299, 18, 'Snacks', 'Mixed nuts', 'Roasted almonds, cashews and walnuts for a protein boost.'),
  P(18, 'Dark chocolate', '70% cocoa · 100 g', 149, 0, 'Snacks', 'Dark chocolate', 'Intense 70% cocoa, smooth with a clean finish.'),
];

export const deals = [
  { id: 'd1', title: 'Breakfast combo', desc: 'Sourdough + milk + 6 eggs', imgs: ['Sourdough', 'Full cream milk', 'Eggs'], price: 199, mrp: 253, bg: '#f5e8c5', deep: '#6a3f12' },
  { id: 'd2', title: 'Berry boost', desc: 'Strawberries + blueberries', imgs: ['Strawberries', 'Blueberries'], price: 279, mrp: 328, bg: '#f8dede', deep: '#8a2b3a' },
  { id: 'd3', title: 'Movie night', desc: 'Chips + popcorn + cola', imgs: ['Potato chips', 'Popcorn', 'Cola cooler'], price: 139, mrp: 159, bg: '#fbe0d2', deep: '#7a2514' },
  { id: 'd4', title: 'Plant milk duo', desc: 'Almond + oat milk, 1 L each', imgs: ['Almond milk', 'Oat milk'], price: 269, mrp: 348, bg: '#dde9f6', deep: '#1c3f66' },
  { id: 'd5', title: 'Veggie basket', desc: 'Broccoli, carrots, tomatoes', imgs: ['Broccoli', 'Carrots', 'Tomatoes'], price: 129, mrp: 163, bg: '#e0eccb', deep: '#1e5138' },
];