import { Ingredient, Recipe, DayOfWeek } from './types';

export const STAPLES = ['Salt', 'Water', 'Oil', 'Mustard Oil', 'Soybean Oil', 'Sugar', 'Green Chilies', 'Onion', 'Garlic', 'Ginger'];

export const INGREDIENT_DATABASE: Ingredient[] = [
  // Spices
  { id: 's1', name: 'Turmeric Powder (Holud)', category: 'Spices' },
  { id: 's2', name: 'Chili Powder (Morich)', category: 'Spices' },
  { id: 's3', name: 'Cumin Powder (Jira)', category: 'Spices' },
  { id: 's4', name: 'Coriander Powder (Dhonia)', category: 'Spices' },
  { id: 's5', name: 'Panch Phoron', category: 'Spices' },
  { id: 's6', name: 'Radhuni', category: 'Spices' },
  { id: 's7', name: 'Whole Cumin', category: 'Spices' },
  { id: 's8', name: 'Cardamom (Elach)', category: 'Spices' },
  { id: 's9', name: 'Cinnamon (Daruchini)', category: 'Spices' },
  { id: 's10', name: 'Bay Leaf (Tejpatta)', category: 'Spices' },
  { id: 's11', name: 'Garam Masala', category: 'Spices' },

  // Proteins
  { id: 'p1', name: 'Ilish Fish', category: 'Proteins' },
  { id: 'p2', name: 'Rui Fish', category: 'Proteins' },
  { id: 'p3', name: 'Beef', category: 'Proteins' },
  { id: 'p4', name: 'Chicken', category: 'Proteins' },
  { id: 'p5', name: 'Masoor Dal (Red Lentil)', category: 'Proteins' },
  { id: 'p6', name: 'Moong Dal', category: 'Proteins' },
  { id: 'p7', name: 'Egg', category: 'Proteins' },
  { id: 'p8', name: 'Chhola (Chickpeas)', category: 'Proteins' },
  { id: 'p9', name: 'Chingri (Prawns)', category: 'Proteins' },

  // Vegetables
  { id: 'v1', name: 'Alu (Potato)', category: 'Vegetables' },
  { id: 'v2', name: 'Begun (Eggplant)', category: 'Vegetables' },
  { id: 'v3', name: 'Potol (Pointed Gourd)', category: 'Vegetables' },
  { id: 'v4', name: 'Laau (Bottle Gourd)', category: 'Vegetables' },
  { id: 'v5', name: 'Palong Shaak (Spinach)', category: 'Vegetables' },
  { id: 'v6', name: 'Tomato', category: 'Vegetables' },
  { id: 'v7', name: 'Cauliflower (Fulkopi)', category: 'Vegetables' },
  { id: 'v8', name: 'Shim (Flat Beans)', category: 'Vegetables' },
  { id: 'v9', name: 'Dherosh (Okra)', category: 'Vegetables' },

  // Grains
  { id: 'g1', name: 'Rice (Miniket/Nazir)', category: 'Grains' },
  { id: 'g2', name: 'Basmati Rice', category: 'Grains' },
  { id: 'g3', name: 'Muri (Puffed Rice)', category: 'Grains' },
  { id: 'g4', name: 'Atta (Flour)', category: 'Grains' },
  { id: 'g5', name: 'Pulao Rice (Chinigura)', category: 'Grains' },
];

export const BANGLADESHI_RECIPES: Recipe[] = [
  {
    id: 1,
    name: "Shorshe Ilish",
    englishName: "Hilsa in Mustard Sauce",
    category: "Main",
    ingredients: ["Ilish Fish", "Mustard Oil", "Turmeric Powder (Holud)", "Green Chilies", "Salt"],
    instructions: "Marinate fish with turmeric and salt. Make a paste of mustard seeds and green chilies. Cook fish in mustard oil with the paste.",
    tags: ["Traditional", "Fish", "Rainy Day"],
    isSpecial: true
  },
  {
    id: 2,
    name: "Alu Bharta",
    englishName: "Spicy Mashed Potato",
    category: "Side",
    ingredients: ["Alu (Potato)", "Mustard Oil", "Onion", "Green Chilies", "Salt", "Coriander Leaf (Optional)"],
    instructions: "Boil potatoes and mash them. Fry dried chilies and onions. Mix everything with raw mustard oil.",
    tags: ["Comfort Food", "Quick"]
  },
  {
    id: 3,
    name: "Bhuna Khichuri",
    englishName: "Roasted Lentil and Rice",
    category: "Main",
    ingredients: ["Pulao Rice (Chinigura)", "Moong Dal", "Ginger", "Cumin Powder (Jira)", "Turmeric Powder (Holud)", "Garam Masala", "Mustard Oil", "Onion"],
    instructions: "Roast moong dal. Mix with rice. Cook with spices and ginger paste until fluffy.",
    tags: ["Rainy Day", "Comfort Food"],
    isSpecial: true
  },
  {
    id: 4,
    name: "Patla Masoor Dal",
    englishName: "Thin Red Lentil Soup",
    category: "Main",
    ingredients: ["Masoor Dal (Red Lentil)", "Turmeric Powder (Holud)", "Salt", "Onion", "Garlic", "Mustard Oil", "Green Chilies"],
    instructions: "Boil lentils with turmeric and salt. Temper (Baghar) with garlic and onions in oil.",
    tags: ["Staple", "Everyday"]
  },
  {
    id: 5,
    name: "Beef Bhuna",
    englishName: "Spicy Curried Beef",
    category: "Main",
    ingredients: ["Beef", "Onion", "Ginger", "Garlic", "Cumin Powder (Jira)", "Chili Powder (Morich)", "Turmeric Powder (Holud)", "Garam Masala", "Cardamom (Elach)", "Cinnamon (Daruchini)", "Bay Leaf (Tejpatta)", "Oil"],
    instructions: "Marinate beef with all spices. Slow cook until oil separates and meat is tender.",
    tags: ["Rich", "Party Food"],
    isSpecial: true
  },
  {
    id: 6,
    name: "Rui Macher Jhol",
    englishName: "Carp Fish Curry",
    category: "Main",
    ingredients: ["Rui Fish", "Alu (Potato)", "Turmeric Powder (Holud)", "Chili Powder (Morich)", "Cumin Powder (Jira)", "Oil", "Green Chilies"],
    instructions: "Lightly fry the fish. Cook potatoes in spices. Add water to make gravy and add fish.",
    tags: ["Everyday", "Healthy"]
  },
  {
    id: 7,
    name: "Dim Bhaji",
    englishName: "Bangladeshi Omelette",
    category: "Breakfast",
    ingredients: ["Egg", "Onion", "Green Chilies", "Salt", "Oil"],
    instructions: "Whisk egg with chopped onions and chilies. Fry in oil.",
    tags: ["Quick", "Breakfast"]
  },
  {
    id: 8,
    name: "Begun Bhaja",
    englishName: "Fried Eggplant",
    category: "Side",
    ingredients: ["Begun (Eggplant)", "Turmeric Powder (Holud)", "Salt", "Chili Powder (Morich)", "Oil"],
    instructions: "Slice eggplant into rounds. Rub with turmeric, salt, and chili. Shallow fry.",
    tags: ["Vegetarian", "Side"]
  },
  {
    id: 9,
    name: "Plain Rice (Bhat)",
    englishName: "Steamed Rice",
    category: "Main",
    ingredients: ["Rice (Miniket/Nazir)", "Water"],
    instructions: "Wash rice thoroughly. Boil until tender. Drain water (or cook absorption method).",
    tags: ["Staple", "Essential"]
  },
  {
    id: 10,
    name: "Ruti / Chapati",
    englishName: "Flatbread",
    category: "Breakfast",
    ingredients: ["Atta (Flour)", "Water", "Salt"],
    instructions: "Knead flour into dough with warm water. Roll flat and roast on tawa.",
    tags: ["Staple", "Breakfast"]
  },
  {
    id: 11,
    name: "Alu Bhaji",
    englishName: "Stir-fried Potato",
    category: "Breakfast",
    ingredients: ["Alu (Potato)", "Turmeric Powder (Holud)", "Onion", "Green Chilies", "Oil", "Salt"],
    instructions: "Julienne potatoes. Stir fry with turmeric and onions until soft.",
    tags: ["Breakfast", "Easy"]
  },
  {
    id: 12,
    name: "Palong Shaak Bhaji",
    englishName: "Stir-fried Spinach",
    category: "Side",
    ingredients: ["Palong Shaak (Spinach)", "Garlic", "Dried Chilies", "Salt", "Oil"],
    instructions: "Chop spinach. Stir fry quickly with garlic and dried chilies.",
    tags: ["Healthy", "Quick"]
  },
  {
    id: 13,
    name: "Chicken Curry",
    englishName: "Murgir Jhol",
    category: "Main",
    ingredients: ["Chicken", "Alu (Potato)", "Onion", "Ginger", "Garlic", "Turmeric Powder (Holud)", "Chili Powder (Morich)", "Cumin Powder (Jira)", "Garam Masala", "Oil"],
    instructions: "Classic chicken curry with potatoes. Cook until gravy is medium thickness.",
    tags: ["Popular", "Family Favorite"]
  },
  {
    id: 14,
    name: "Chingri Malai Curry",
    englishName: "Prawn in Coconut Milk",
    category: "Main",
    ingredients: ["Chingri (Prawns)", "Coconut Milk", "Onion", "Ginger", "Garlic", "Turmeric Powder (Holud)", "Chili Powder (Morich)", "Garam Masala", "Ghee", "Sugar"],
    instructions: "Cook prawns in a rich, sweet and savory coconut milk gravy.",
    tags: ["Special", "Festive"],
    isSpecial: true
  },
  {
    id: 15,
    name: "Laau Chingri",
    englishName: "Bottle Gourd with Prawns",
    category: "Main",
    ingredients: ["Laau (Bottle Gourd)", "Chingri (Prawns)", "Turmeric Powder (Holud)", "Cumin Powder (Jira)", "Green Chilies", "Oil"],
    instructions: "Cook bottle gourd with small prawns until the gourd releases water and softens.",
    tags: ["Light", "Summer"]
  },
  {
    id: 16,
    name: "Dal Bharta",
    englishName: "Mashed Lentils",
    category: "Side",
    ingredients: ["Masoor Dal (Red Lentil)", "Onion", "Garlic", "Dried Chilies", "Mustard Oil", "Salt"],
    instructions: "Boil dal until dry. Mash with fried onions, garlic, and mustard oil.",
    tags: ["Comfort Food", "Side"]
  },
  {
    id: 17,
    name: "Potol Bhaji",
    englishName: "Fried Pointed Gourd",
    category: "Side",
    ingredients: ["Potol (Pointed Gourd)", "Turmeric Powder (Holud)", "Salt", "Chili Powder (Morich)", "Oil"],
    instructions: "Scrape potol, slit ends, rub spices and fry until golden.",
    tags: ["Vegetarian", "Side"]
  }
];

export const DAYS_OF_WEEK: DayOfWeek[] = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
