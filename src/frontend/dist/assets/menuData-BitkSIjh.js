const menuData = [
  // MOMOS
  {
    id: 1,
    name: "Soya Steam Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 45, full: 60 },
    description: "Healthy soya-filled steamed dumplings",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 2,
    name: "Veg Steam Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 45, full: 60 },
    description: "Fresh vegetables wrapped in soft dough",
    isVeg: true,
    isBestSeller: true
  },
  {
    id: 3,
    name: "Paneer Steam Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 55, full: 80 },
    description: "Cottage cheese stuffed steamed momos",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 4,
    name: "Soya Butter Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 55, full: 70 },
    description: "Soya momos tossed in rich butter sauce",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 5,
    name: "Veg Butter Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 55, full: 70 },
    description: "Veg momos in creamy butter sauce",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 6,
    name: "Paneer Butter Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 65, full: 90 },
    description: "Paneer momos in rich buttery sauce",
    isVeg: true,
    isBestSeller: true
  },
  {
    id: 7,
    name: "Soya Fry Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 55, full: 70 },
    description: "Crispy fried soya momos",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 8,
    name: "Veg Fry Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 55, full: 70 },
    description: "Golden fried vegetable momos",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 9,
    name: "Soya Pan Fry Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 80, full: 120 },
    description: "Soya momos pan-fried to perfection",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 10,
    name: "Veg Pan Fry Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 80, full: 120 },
    description: "Veggie momos sizzled on hot iron pan",
    isVeg: true,
    isBestSeller: true
  },
  {
    id: 11,
    name: "Paneer Pan Fry Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 100, full: 130 },
    description: "Paneer momos with crispy pan-fried crust",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 12,
    name: "Soya Kurkure Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 70, full: 90 },
    description: "Extra crunchy soya kurkure momos",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 13,
    name: "Veg Kurkure Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 70, full: 90 },
    description: "Super crunchy veggie kurkure momos",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 14,
    name: "Paneer Kurkure Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 90, full: 120 },
    description: "Crispy paneer kurkure momos",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 15,
    name: "Soya Afghani Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 110, full: 150 },
    description: "Creamy afghani-style soya momos",
    isVeg: true,
    isBestSeller: true
  },
  {
    id: 16,
    name: "Veg Afghani Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 110, full: 150 },
    description: "Rich creamy afghani vegetable momos",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 17,
    name: "Paneer Afghani Momos",
    category: "Momos",
    priceVariant: { kind: "halfFull", half: 140, full: 180 },
    description: "Premium paneer in velvety afghani sauce",
    isVeg: true,
    isBestSeller: true
  },
  // BURGER
  {
    id: 18,
    name: "Veg Tikki Burger",
    category: "Burger",
    priceVariant: { kind: "single", price: 50 },
    description: "Classic veggie tikki in a soft bun",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 19,
    name: "Cheese Veg Tikki",
    category: "Burger",
    priceVariant: { kind: "single", price: 60 },
    description: "Veg tikki burger with extra cheese",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 20,
    name: "Paneer Tikki",
    category: "Burger",
    priceVariant: { kind: "single", price: 80 },
    description: "Spicy paneer tikki burger",
    isVeg: true,
    isBestSeller: true
  },
  {
    id: 21,
    name: "Paneer Cheese Tikki",
    category: "Burger",
    priceVariant: { kind: "single", price: 90 },
    description: "Paneer tikki loaded with melted cheese",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 22,
    name: "Veg Spicy Burger",
    category: "Burger",
    priceVariant: { kind: "single", price: 60 },
    description: "Fiery hot veggie burger",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 23,
    name: "Veg Spicy Cheese",
    category: "Burger",
    priceVariant: { kind: "single", price: 70 },
    description: "Spicy veg burger with cheese",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 24,
    name: "Koras Special Burger",
    category: "Burger",
    priceVariant: { kind: "single", price: 90 },
    description: "Our signature burger with secret sauce",
    isVeg: true,
    isBestSeller: true
  },
  {
    id: 25,
    name: "Kurkure Burger",
    category: "Burger",
    priceVariant: { kind: "single", price: 110 },
    description: "Crunchy kurkure-coated burger patty",
    isVeg: true,
    isBestSeller: true
  },
  // PIZZA
  {
    id: 26,
    name: "Tomato Pizza",
    category: "Pizza",
    priceVariant: { kind: "twoSizes", small: 120, large: 170 },
    description: "Classic tomato base with herbs",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 27,
    name: "Onion Pizza",
    category: "Pizza",
    priceVariant: { kind: "twoSizes", small: 120, large: 170 },
    description: "Caramelized onion topping pizza",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 28,
    name: "Corn Pizza",
    category: "Pizza",
    priceVariant: { kind: "twoSizes", small: 120, large: 170 },
    description: "Sweet corn topped cheesy pizza",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 29,
    name: "Cheesy Pizza",
    category: "Pizza",
    priceVariant: { kind: "twoSizes", small: 130, large: 190 },
    description: "Extra cheese on every bite",
    isVeg: true,
    isBestSeller: true
  },
  {
    id: 30,
    name: "Veggie Pizza",
    category: "Pizza",
    priceVariant: { kind: "twoSizes", small: 130, large: 190 },
    description: "Loaded with fresh garden vegetables",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 31,
    name: "Mexican Pizza",
    category: "Pizza",
    priceVariant: { kind: "twoSizes", small: 140, large: 200 },
    description: "Spicy Mexican-style toppings",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 32,
    name: "Paneer Pizza",
    category: "Pizza",
    priceVariant: { kind: "twoSizes", small: 150, large: 210 },
    description: "Marinated paneer chunks on pizza",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 33,
    name: "Supreme Pizza",
    category: "Pizza",
    priceVariant: { kind: "twoSizes", small: 150, large: 230 },
    description: "The ultimate loaded pizza experience",
    isVeg: true,
    isBestSeller: true
  },
  // SHAKES
  {
    id: 34,
    name: "Vanilla Shake",
    category: "Shakes",
    priceVariant: { kind: "single", price: 80 },
    description: "Creamy classic vanilla milkshake",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 35,
    name: "Cold Coffee",
    category: "Shakes",
    priceVariant: { kind: "single", price: 80 },
    description: "Chilled coffee shake with ice cream",
    isVeg: true,
    isBestSeller: true
  },
  {
    id: 36,
    name: "Strawberry Shake",
    category: "Shakes",
    priceVariant: { kind: "single", price: 80 },
    description: "Fresh strawberry blended milkshake",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 37,
    name: "Chocolate Shake",
    category: "Shakes",
    priceVariant: { kind: "single", price: 80 },
    description: "Rich dark chocolate milkshake",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 38,
    name: "Butterscotch Shake",
    category: "Shakes",
    priceVariant: { kind: "single", price: 90 },
    description: "Sweet butterscotch caramel shake",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 39,
    name: "Choco Chip Shake",
    category: "Shakes",
    priceVariant: { kind: "single", price: 90 },
    description: "Chocolate shake with crunchy choco chips",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 40,
    name: "Paan Shake",
    category: "Shakes",
    priceVariant: { kind: "single", price: 80 },
    description: "Refreshing paan flavored shake",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 41,
    name: "Oreo Shake",
    category: "Shakes",
    priceVariant: { kind: "single", price: 100 },
    description: "Oreo cookies blended into creamy shake",
    isVeg: true,
    isBestSeller: true
  },
  {
    id: 42,
    name: "KitKat Shake",
    category: "Shakes",
    priceVariant: { kind: "single", price: 110 },
    description: "KitKat bar blended into thick shake",
    isVeg: true,
    isBestSeller: false
  },
  // OTHERS
  {
    id: 43,
    name: "White Sauce Pasta",
    category: "Others",
    priceVariant: { kind: "halfFull", half: 110, full: 150 },
    description: "Creamy white sauce penne pasta",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 44,
    name: "French Fries",
    category: "Others",
    priceVariant: { kind: "twoSizes", small: 60, large: 90 },
    description: "Crispy golden salted french fries",
    isVeg: true,
    isBestSeller: true
  },
  {
    id: 45,
    name: "Spring Roll",
    category: "Others",
    priceVariant: { kind: "single", price: 40 },
    description: "Crunchy vegetable spring rolls",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 46,
    name: "Kurkure Spring Roll",
    category: "Others",
    priceVariant: { kind: "single", price: 50 },
    description: "Extra crunchy kurkure spring rolls",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 47,
    name: "Manchurian",
    category: "Others",
    priceVariant: { kind: "halfFull", half: 80, full: 120 },
    description: "Classic veg manchurian in sauce",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 48,
    name: "Chilli Potato",
    category: "Others",
    priceVariant: { kind: "halfFull", half: 70, full: 110 },
    description: "Spicy crispy chilli potatoes",
    isVeg: true,
    isBestSeller: true
  },
  {
    id: 49,
    name: "Hakka Noodles",
    category: "Others",
    priceVariant: { kind: "single", price: 70 },
    description: "Stir-fried vegetable hakka noodles",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 50,
    name: "Veg Noodles",
    category: "Others",
    priceVariant: { kind: "single", price: 70 },
    description: "Mixed vegetable noodles",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 51,
    name: "Singapore Noodles",
    category: "Others",
    priceVariant: { kind: "single", price: 80 },
    description: "Spiced Singapore-style noodles",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 52,
    name: "Butter Masala Maggi",
    category: "Others",
    priceVariant: { kind: "single", price: 50 },
    description: "Masala maggi with butter tadka",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 53,
    name: "Veg Maggi",
    category: "Others",
    priceVariant: { kind: "single", price: 70 },
    description: "Maggi noodles with mixed vegetables",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 54,
    name: "Veg Cheese Sandwich",
    category: "Others",
    priceVariant: { kind: "single", price: 80 },
    description: "Grilled veg cheese sandwich",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 55,
    name: "Paneer Cheese Sandwich",
    category: "Others",
    priceVariant: { kind: "single", price: 100 },
    description: "Premium paneer and cheese sandwich",
    isVeg: true,
    isBestSeller: false
  },
  // ADD-ONS
  {
    id: 56,
    name: "Extra Cheese",
    category: "Burger",
    priceVariant: { kind: "single", price: 10 },
    description: "Extra cheese add-on for burgers",
    isVeg: true,
    isBestSeller: false
  },
  {
    id: 57,
    name: "Extra Cheese",
    category: "Others",
    priceVariant: { kind: "single", price: 15 },
    description: "Extra cheese add-on for other items",
    isVeg: true,
    isBestSeller: false
  }
];
menuData.filter((item) => item.isBestSeller);
export {
  menuData as m
};
