export const categories = ['All', 'Hot Coffee', 'Cold Coffee', 'Bakery', 'Mocktails', 'Soft Drinks', 'Cakes', 'Cookies', 'Desserts', 'Snacks'] as const
export type Category = (typeof categories)[number]
type Category = (typeof categories)[number]
export type MenuItem = { name: string; category: Exclude<Category, 'All'>; image?: string; description: string }

export const menu: MenuItem[] = [
  { name: 'Classic Cappuccino', category: 'Hot Coffee', image: 'cappuccino', description: 'Rich espresso, silky steamed milk, and a cloud of foam.' },
  { name: 'Iced Latte', category: 'Cold Coffee', image: 'iced-latte', description: 'Smooth espresso poured over ice and your choice of milk.' },
  { name: 'Butter Croissant', category: 'Bakery', image: 'croissant', description: 'Golden, flaky layers with a soft, buttery center.' },
  { name: 'Chocolate Layer Cake', category: 'Cakes', image: 'chocolate-cake', description: 'Tender chocolate sponge layered with dark chocolate frosting.' },
  { name: 'Virgin Mint Mojito', category: 'Mocktails', image: 'mint-mojito', description: 'Fresh mint and lime topped with soda over crushed ice.' },
  { name: 'Chocolate Chip Cookies', category: 'Cookies', image: 'chocolate-chip-cookies', description: 'Soft-centered cookies with crisp edges and chunks of chocolate.' },
  { name: 'Flat White', category: 'Hot Coffee', description: 'A double espresso topped with a thin layer of steamed milk.' },
  { name: 'Americano', category: 'Hot Coffee', description: 'Espresso lengthened with hot water for a clean, bold cup.' },
  { name: 'Cold Brew', category: 'Cold Coffee', description: 'Slow-steeped coffee served black over ice.' },
  { name: 'Iced Mocha', category: 'Cold Coffee', description: 'Espresso, milk, and dark cocoa poured over ice.' },
  { name: 'Almond Croissant', category: 'Bakery', description: 'Flaky pastry filled with almond cream and topped with toasted almonds.' },
  { name: 'Blueberry Muffin', category: 'Bakery', description: 'A soft vanilla muffin dotted with juicy blueberries.' },
  { name: 'Berry Basil Fizz', category: 'Mocktails', description: 'Crushed berries, fresh basil, lemon, and sparkling water.' },
  { name: 'Peach Ginger Spritz', category: 'Mocktails', description: 'Peach, bright citrus, and a splash of ginger ale.' },
  { name: 'Pineapple Cooler', category: 'Mocktails', description: 'Pineapple juice, lime, and a splash of soda.' },
  { name: 'Coca-Cola', category: 'Soft Drinks', description: 'Classic cola, served chilled.' },
  { name: 'Coca-Cola Zero Sugar', category: 'Soft Drinks', description: 'A chilled zero-sugar cola.' },
  { name: 'Sprite', category: 'Soft Drinks', description: 'A crisp lemon-lime soda.' },
  { name: 'Fanta Orange', category: 'Soft Drinks', description: 'Orange soda served cold.' },
  { name: 'Carrot Cake', category: 'Cakes', description: 'Spiced carrot sponge with tangy cream cheese frosting.' },
  { name: 'Lemon Loaf Cake', category: 'Cakes', description: 'A buttery slice with lemon zest and a tart glaze.' },
  { name: 'Oatmeal Raisin Cookie', category: 'Cookies', description: 'Chewy oats, sweet raisins, and a hint of cinnamon.' },
  { name: 'Butter Shortbread', category: 'Cookies', description: 'A crumbly, buttery biscuit for dipping in your coffee.' },
  { name: 'Affogato', category: 'Desserts', description: 'A scoop of vanilla gelato with a shot of hot espresso.' },
  { name: 'Salted Caramel Brownie', category: 'Desserts', description: 'A fudgy brownie finished with caramel and flaky sea salt.' },
  { name: 'Vanilla Panna Cotta', category: 'Desserts', description: 'Silky vanilla cream topped with berry compote.' },
  { name: 'Hummus & Pita', category: 'Snacks', description: 'Creamy chickpea dip with olive oil and warm pita wedges.' },
  { name: 'Tomato & Basil Bruschetta', category: 'Snacks', description: 'Toasted sourdough topped with fresh tomato, basil, and olive oil.' },
  { name: 'Spiced Roasted Nuts', category: 'Snacks', description: 'A handful of roasted almonds and cashews with mild spices.' },
  { name: 'Cheddar & Herb Scone', category: 'Snacks', description: 'A savory scone baked with mature cheddar and chopped chives.' },
]
