// The cafe's menu card.
//
// Each item needs: id (unique, never reuse), name, description, price,
// category, diet and an image path. Images live in public/images, so the
// path is written from the site root, e.g. "/images/Latte.jpg".
// Set image to null and the card shows a styled placeholder instead.
//
// diet: "veg" | "egg" | "nonveg"  -> draws the green / amber / red marker
// tags: short labels shown under the description
// signature: true puts a "House Favourite" ribbon on the card

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'lunch', label: 'Lunch' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'desserts', label: 'Desserts' }
];

export const menuItems = [
  // ---------------- Breakfast ----------------
  {
    id: 1,
    name: 'Avocado Toast',
    description: 'Sourdough, smashed avocado, cherry tomatoes, poached eggs',
    price: 12.99,
    image: '/images/avocado-toast.jpg',
    category: 'breakfast',
    diet: 'egg',
    tags: ['Served till noon']
  },
  {
    id: 2,
    name: 'Berry Pancakes',
    description: 'Fluffy buttermilk pancakes with mixed berries and maple syrup',
    price: 10.99,
    image: '/images/Pancakes.jpg',
    category: 'breakfast',
    diet: 'veg',
    tags: ['Contains gluten']
  },
  {
    id: 3,
    name: 'Breakfast Bowl',
    description: 'Greek yoghurt, toasted granola, seasonal fruit and local honey',
    price: 11.5,
    image: '/images/Breakfast-Bowl.jpg',
    category: 'breakfast',
    diet: 'veg',
    tags: ['Contains nuts']
  },
  {
    id: 100,
    name: 'Masala Dosa',
    description: 'Crispy rice crepe filled with spiced potato, with chutney and sambar',
    price: 9.99,
    image: '/images/Masala-Dosa.jpg',
    category: 'breakfast',
    diet: 'veg',
    tags: ['Vegan', 'Gluten free'],
    signature: true
  },
  {
    id: 103,
    name: 'Akuri on Sourdough',
    description: 'Parsi spiced scrambled eggs, coriander and green chilli, on toasted sourdough',
    price: 11.25,
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Egg-bhurji.jpg?width=800',
    category: 'breakfast',
    diet: 'egg',
    tags: ['Mildly spiced']
  },

  // ---------------- Lunch ----------------
  {
    id: 4,
    name: 'Grilled Cheese',
    description: 'Three-cheese blend on artisan bread, served with tomato soup',
    price: 11.99,
    image: '/images/Grilled-cheese.jpg',
    category: 'lunch',
    diet: 'veg',
    tags: ['Comes with soup']
  },
  {
    id: 5,
    name: 'Chicken Panini',
    description: 'Grilled chicken, basil pesto and mozzarella, pressed warm',
    price: 13.99,
    image: '/images/Chicken-Panini.jpg',
    category: 'lunch',
    diet: 'nonveg',
    tags: []
  },
  {
    id: 102,
    name: 'Pav Bhaji',
    description: 'Spiced mashed vegetables with butter-toasted pav and raw onion',
    price: 10.5,
    image: '/images/Pav-Bhaji.jpg',
    category: 'lunch',
    diet: 'veg',
    tags: ['Spicy'],
    signature: true
  },
  {
    id: 104,
    name: 'Paneer Tikka Panini',
    description: 'Charred paneer tikka, mint chutney and red onion, pressed in ciabatta',
    price: 12.5,
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Grilled_Paneer_Tikka.jpg?width=800',
    category: 'lunch',
    diet: 'veg',
    tags: ['Spicy']
  },
  {
    id: 105,
    name: 'Keema Pav',
    description: 'Slow-cooked spiced lamb mince with buttered pav and a fried egg',
    price: 13.25,
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Keema_Matar_%28a_dish_from_India%29.jpg?width=800',
    category: 'lunch',
    diet: 'nonveg',
    tags: ['Spicy']
  },

  // ---------------- Drinks ----------------
  {
    id: 7,
    name: 'Espresso',
    description: 'Single shot of our house blend, roasted in Chennai',
    price: 3.5,
    image: '/images/Espresso.jpg',
    category: 'drinks',
    subcategory: 'coffee',
    diet: 'veg',
    tags: []
  },
  {
    id: 11,
    name: 'Americano',
    description: 'Espresso lengthened with hot water',
    price: 4.0,
    image: '/images/Americano.jpg',
    category: 'drinks',
    subcategory: 'coffee',
    diet: 'veg',
    tags: []
  },
  {
    id: 8,
    name: 'Cappuccino',
    description: 'Espresso with steamed milk and a thick cap of foam',
    price: 4.75,
    image: '/images/Cappuccino.jpg',
    category: 'drinks',
    subcategory: 'coffee',
    diet: 'veg',
    tags: []
  },
  {
    id: 10,
    name: 'Flat White',
    description: 'Double ristretto with silky microfoam',
    price: 5.5,
    image: '/images/Flat-White.jpg',
    category: 'drinks',
    subcategory: 'coffee',
    diet: 'veg',
    tags: []
  },
  {
    id: 9,
    name: 'Latte',
    description: 'Espresso with generous steamed milk',
    price: 5.25,
    image: '/images/Latte.jpg',
    category: 'drinks',
    subcategory: 'coffee',
    diet: 'veg',
    tags: ['Oat milk on request']
  },
  {
    id: 12,
    name: 'Mocha',
    description: 'Espresso, dark chocolate and steamed milk',
    price: 5.75,
    image: '/images/Mocha.jpg',
    category: 'drinks',
    subcategory: 'coffee',
    diet: 'veg',
    tags: []
  },
  {
    id: 106,
    name: 'Madras Kaapi',
    description: 'Our signature blend, brewed in a steel filter and pulled frothy with hot milk',
    price: 4.25,
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Filter_Coffee_from_Saravana_Bhavan.jpg?width=800',
    category: 'drinks',
    subcategory: 'coffee',
    diet: 'veg',
    tags: ['Served in a davara tumbler'],
    signature: true
  },
  {
    id: 107,
    name: 'Masala Chai',
    description: 'Assam leaf simmered with ginger, cardamom and clove',
    price: 3.75,
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Masala_Chai.JPG?width=800',
    category: 'drinks',
    subcategory: 'chai',
    diet: 'veg',
    tags: []
  },
  {
    id: 15,
    name: 'Affogato',
    description: 'A shot of espresso poured over vanilla gelato',
    price: 6.5,
    image: '/images/Affogato.jpg',
    category: 'drinks',
    subcategory: 'coffee',
    diet: 'veg',
    tags: ['Contains dairy']
  },

  // ---------------- Desserts ----------------
  {
    id: 108,
    name: 'Gulab Jamun Cheesecake',
    description: 'Baked cheesecake over a biscuit base, soaked in rose and cardamom syrup',
    price: 7.5,
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Gulab_Jamun_1.jpg?width=800',
    category: 'desserts',
    diet: 'veg',
    tags: ['Contains dairy'],
    signature: true
  },
  {
    id: 109,
    name: 'Tiramisu',
    description: 'Mascarpone and savoiardi soaked in our own espresso',
    price: 7.0,
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Tiramis%C3%B9_serving_on_a_white_plate%2C_June_2008.jpg?width=800',
    category: 'desserts',
    diet: 'egg',
    tags: ['Contains dairy']
  }
];
