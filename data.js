// ── Menu Categories ──
const categories = ['All', 'Starters', 'Main Course', 'Desserts', 'Drinks'];

// ── Menu Items ──
const menuItems = [
  { id:'m1',  name:'Bruschetta',          cat:'Starters',     price:6.99,  desc:'Toasted bread with tomatoes, garlic & fresh basil',               emoji:'🍞', veg:true,  pop:true  },
  { id:'m2',  name:'Crispy Calamari',     cat:'Starters',     price:9.50,  desc:'Lightly breaded squid rings with marinara',                        emoji:'🦑', veg:false, pop:false },
  { id:'m3',  name:'Soup of the Day',     cat:'Starters',     price:5.99,  desc:'Chef\'s homemade seasonal soup with bread roll',                   emoji:'🍲', veg:true,  pop:false },
  { id:'m4',  name:'Grilled Salmon',      cat:'Main Course',  price:18.99, desc:'Atlantic salmon fillet with lemon butter sauce & veggies',         emoji:'🐟', veg:false, pop:true  },
  { id:'m5',  name:'Pasta Carbonara',     cat:'Main Course',  price:14.50, desc:'Creamy pasta with bacon, egg, parmesan & black pepper',            emoji:'🍝', veg:false, pop:true  },
  { id:'m6',  name:'Mushroom Risotto',    cat:'Main Course',  price:13.99, desc:'Arborio rice with wild mushrooms and truffle oil',                 emoji:'🍄', veg:true,  pop:false },
  { id:'m7',  name:'Chicken Parmigiana', cat:'Main Course',  price:16.50, desc:'Breaded chicken with marinara, mozzarella & basil',                emoji:'🍗', veg:false, pop:true  },
  { id:'m8',  name:'Tiramisu',            cat:'Desserts',     price:7.50,  desc:'Classic Italian coffee dessert with mascarpone',                   emoji:'🎂', veg:true,  pop:true  },
  { id:'m9',  name:'Panna Cotta',         cat:'Desserts',     price:6.50,  desc:'Silky vanilla cream with berry coulis',                            emoji:'🍮', veg:true,  pop:false },
  { id:'m10', name:'Chocolate Lava Cake', cat:'Desserts',     price:8.00,  desc:'Warm chocolate cake with molten center & vanilla ice cream',       emoji:'🍫', veg:true,  pop:true  },
  { id:'m11', name:'Mango Mocktail',      cat:'Drinks',       price:4.99,  desc:'Fresh mango blended with mint, lime & soda',                      emoji:'🥭', veg:true,  pop:true  },
  { id:'m12', name:'Classic Lemonade',    cat:'Drinks',       price:3.99,  desc:'Freshly squeezed lemon with honey & mint',                        emoji:'🍋', veg:true,  pop:false },
  { id:'m13', name:'Sparkling Water',     cat:'Drinks',       price:2.50,  desc:'Chilled sparkling mineral water (500ml)',                          emoji:'💧', veg:true,  pop:false },
  { id:'m14', name:'Espresso',            cat:'Drinks',       price:3.50,  desc:'Double shot of our signature house blend',                         emoji:'☕', veg:true,  pop:false },
];

// ── Seed Orders (Admin Dashboard pre-populated) ──
let orders = [
  {
    id: 'ord_001', table: 3, status: 'New',
    items: [
      { id:'m4', name:'Grilled Salmon',  qty:1, price:18.99 },
      { id:'m11',name:'Mango Mocktail',  qty:2, price:4.99  }
    ],
    total: 28.97, time: '18:32', note: 'No lemon please'
  },
  {
    id: 'ord_002', table: 7, status: 'Preparing',
    items: [
      { id:'m5', name:'Pasta Carbonara', qty:2, price:14.50 }
    ],
    total: 29.00, time: '18:20', note: ''
  },
  {
    id: 'ord_003', table: 2, status: 'Served',
    items: [
      { id:'m8', name:'Tiramisu',  qty:2, price:7.50 },
      { id:'m14',name:'Espresso',  qty:2, price:3.50 }
    ],
    total: 22.00, time: '18:05', note: 'Extra coffee'
  },
  {
    id: 'ord_004', table: 5, status: 'New',
    items: [
      { id:'m1', name:'Bruschetta',         qty:2, price:6.99  },
      { id:'m7', name:'Chicken Parmigiana', qty:1, price:16.50 }
    ],
    total: 30.48, time: '18:45', note: ''
  },
];
