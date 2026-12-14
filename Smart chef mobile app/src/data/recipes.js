export const MOODS = [
  {
    id: 'quick',
    label: 'Quick & Easy',
    subtitle: 'Under 20 mins, minimal cleanup',
    icon: 'Zap',
  },
  {
    id: 'comfort',
    label: 'Comfort Craving',
    subtitle: 'Warm, hearty, soul-satisfying',
    icon: 'Coffee',
  },
  {
    id: 'healthy',
    label: 'Light & Fresh',
    subtitle: 'Balanced, vibrant, nourishing',
    icon: 'Leaf',
  },
  {
    id: 'spicy',
    label: 'Bold & Spicy',
    subtitle: 'Punchy flavors and heat',
    icon: 'Flame',
  },
];

export const FRIDGE_STAPLES = [
  'Eggs',
  'Tomatoes',
  'Paneer',
  'Spinach',
  'Garlic',
  'Onion',
  'Butter',
  'Pasta',
  'Avocado',
  'Chickpeas',
  'Basmati Rice',
  'Bell Pepper',
];

export const RECIPES = [
  {
    id: 'paneer-butter-masala',
    title: 'Creamy Paneer Butter Masala',
    cuisine: 'Indian',
    moods: ['comfort', 'spicy'],
    time: 25,
    calories: 460,
    baseServings: 2,
    image:
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80',
    description:
      'Velvety tomato-cashew gravy simmered with soft paneer cubes, aromatic garam masala, and a touch of butter.',
    ingredients: [
      { id: 'paneer', name: 'Fresh Paneer', amount: 200, unit: 'g', price: 95 },
      { id: 'tomatoes', name: 'Ripe Tomatoes', amount: 3, unit: 'pcs', price: 30 },
      { id: 'butter', name: 'Salted Butter', amount: 30, unit: 'g', price: 55 },
      { id: 'onion', name: 'Red Onion', amount: 1, unit: 'pc', price: 20 },
      { id: 'garlic', name: 'Garlic Cloves', amount: 4, unit: 'pcs', price: 15 },
      { id: 'cream', name: 'Fresh Cream', amount: 40, unit: 'ml', price: 45 },
    ],
    steps: [
      {
        title: 'Sauté aromatics',
        instruction:
          'Melt half the butter in a heavy pan over medium heat. Sauté chopped onions and garlic for 4 minutes until soft and translucent.',
        duration: '4 min',
      },
      {
        title: 'Simmer & blend gravy',
        instruction:
          'Add chopped tomatoes and a pinch of salt. Cook for 6 minutes until mushy, then blend into a smooth, velvety puree.',
        duration: '8 min',
      },
      {
        title: 'Fold in paneer & cream',
        instruction:
          'Return puree to the pan with remaining butter. Gently fold in paneer cubes, simmer 5 minutes, and finish with fresh cream.',
        duration: '6 min',
      },
    ],
  },
  {
    id: 'shakshuka-skillet',
    title: 'Spiced Tomato Shakshuka',
    cuisine: 'Mediterranean',
    moods: ['quick', 'spicy', 'healthy'],
    time: 18,
    calories: 320,
    baseServings: 2,
    image:
      'https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=900&q=80',
    description:
      'Poached eggs nestled in a rich, smoky spiced tomato and bell pepper sauce—ready in one skillet.',
    ingredients: [
      { id: 'eggs', name: 'Farm Eggs', amount: 4, unit: 'pcs', price: 48 },
      { id: 'tomatoes', name: 'Ripe Tomatoes', amount: 4, unit: 'pcs', price: 40 },
      { id: 'bell-pepper', name: 'Bell Pepper', amount: 1, unit: 'pc', price: 35 },
      { id: 'garlic', name: 'Garlic Cloves', amount: 3, unit: 'pcs', price: 15 },
      { id: 'spinach', name: 'Baby Spinach', amount: 60, unit: 'g', price: 30 },
    ],
    steps: [
      {
        title: 'Build the spiced base',
        instruction:
          'Sauté diced bell pepper and garlic in olive oil for 3 minutes until fragrant.',
        duration: '3 min',
      },
      {
        title: 'Reduce the tomatoes',
        instruction:
          'Add crushed tomatoes, cumin, and paprika. Simmer for 7 minutes until thickened, then wilt in baby spinach.',
        duration: '7 min',
      },
      {
        title: 'Poach the eggs',
        instruction:
          'Make 4 small wells in the sauce, crack in the eggs, cover with a lid, and cook 5 minutes until whites are set.',
        duration: '5 min',
      },
    ],
  },
  {
    id: 'garlic-butter-pasta',
    title: '15-Min Garlic Herb Pasta',
    cuisine: 'Italian',
    moods: ['quick', 'comfort'],
    time: 15,
    calories: 410,
    baseServings: 2,
    image:
      'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=80',
    description:
      'Silky al dente pasta tossed in golden roasted garlic butter, fresh spinach, and cracked black pepper.',
    ingredients: [
      { id: 'pasta', name: 'Spaghetti Pasta', amount: 200, unit: 'g', price: 85 },
      { id: 'garlic', name: 'Garlic Cloves', amount: 5, unit: 'pcs', price: 15 },
      { id: 'butter', name: 'Salted Butter', amount: 35, unit: 'g', price: 55 },
      { id: 'spinach', name: 'Baby Spinach', amount: 80, unit: 'g', price: 30 },
      { id: 'parmesan', name: 'Parmesan Cheese', amount: 40, unit: 'g', price: 110 },
    ],
    steps: [
      {
        title: 'Boil the pasta',
        instruction:
          'Cook spaghetti in salted boiling water for 9 minutes until al dente. Reserve half a cup of pasta water.',
        duration: '9 min',
      },
      {
        title: 'Infuse garlic butter',
        instruction:
          'Gently warm sliced garlic in butter over low heat for 2 minutes until golden and aromatic—do not brown.',
        duration: '2 min',
      },
      {
        title: 'Emulsify & toss',
        instruction:
          'Toss pasta, spinach, parmesan, and a splash of pasta water together until glossy and emulsified.',
        duration: '3 min',
      },
    ],
  },
  {
    id: 'avocado-chickpea-bowl',
    title: 'Crispy Chickpea & Avocado Bowl',
    cuisine: 'Modern Healthy',
    moods: ['healthy', 'quick'],
    time: 15,
    calories: 360,
    baseServings: 2,
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    description:
      'Crunchy spiced chickpeas, creamy sliced avocado, and crisp greens with a zesty lemon-herb dressing.',
    ingredients: [
      { id: 'chickpeas', name: 'Boiled Chickpeas', amount: 220, unit: 'g', price: 50 },
      { id: 'avocado', name: 'Ripe Avocado', amount: 1, unit: 'pc', price: 90 },
      { id: 'spinach', name: 'Baby Spinach', amount: 100, unit: 'g', price: 30 },
      { id: 'tomatoes', name: 'Cherry Tomatoes', amount: 120, unit: 'g', price: 35 },
      { id: 'lemon', name: 'Fresh Lemon', amount: 1, unit: 'pc', price: 15 },
    ],
    steps: [
      {
        title: 'Crisp the chickpeas',
        instruction:
          'Pan-toss chickpeas with olive oil, paprika, and salt for 5 minutes until lightly golden and crisp.',
        duration: '5 min',
      },
      {
        title: 'Prep fresh greens',
        instruction:
          'Arrange baby spinach and halved cherry tomatoes in bowls. Slice the ripe avocado.',
        duration: '4 min',
      },
      {
        title: 'Assemble & dress',
        instruction:
          'Top greens with warm chickpeas and avocado. Drizzle with fresh lemon juice and olive oil.',
        duration: '2 min',
      },
    ],
  },
  {
    id: 'spiced-egg-fried-rice',
    title: 'Chili Garlic Egg Fried Rice',
    cuisine: 'Asian',
    moods: ['quick', 'spicy', 'comfort'],
    time: 14,
    calories: 430,
    baseServings: 2,
    image:
      'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80',
    description:
      'High-heat wok-tossed basmati rice with fluffy scrambled eggs, toasted garlic, and crisp bell peppers.',
    ingredients: [
      { id: 'basmati-rice', name: 'Cooked Basmati Rice', amount: 300, unit: 'g', price: 65 },
      { id: 'eggs', name: 'Farm Eggs', amount: 3, unit: 'pcs', price: 36 },
      { id: 'garlic', name: 'Garlic Cloves', amount: 4, unit: 'pcs', price: 15 },
      { id: 'bell-pepper', name: 'Bell Pepper', amount: 1, unit: 'pc', price: 35 },
      { id: 'onion', name: 'Red Onion', amount: 1, unit: 'pc', price: 20 },
    ],
    steps: [
      {
        title: 'Scramble the eggs',
        instruction:
          'Whisk eggs with a pinch of salt and softly scramble in a hot wok for 1 minute. Set aside.',
        duration: '2 min',
      },
      {
        title: 'Flash-fry aromatics',
        instruction:
          'Toss minced garlic, diced onion, and bell pepper on high heat for 2 minutes until smoky.',
        duration: '2 min',
      },
      {
        title: 'Toss rice & soy',
        instruction:
          'Add chilled rice and scrambled eggs. Toss vigorously for 3 minutes until every grain is coated.',
        duration: '3 min',
      },
    ],
  },
];
