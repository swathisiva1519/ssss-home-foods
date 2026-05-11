
export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  desc?: string;
  ingredients?: string;
  weight?: string;
}

export const products: Product[] = [
  { 
    id: 1, 
    name: "Tomato Pickle", 
    price: 199, 
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=2672&auto=format&fit=crop", 
    category: "Veg Pickles",
    desc: "A Spicy and tangy traditional South Indian tomato pickle made with sun-dried tomatoes and hand-ground masalas.",
    ingredients: "Tomato, Mustard Seeds, Red Chili Powder, Fenugreek, Sea Salt, Cold Pressed Sesame Oil",
    weight: "250g"
  },
  { 
    id: 2, 
    name: "Healthy bite", 
    price: 340, 
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=2540&auto=format&fit=crop", 
    category: "Healthy Snacks",
    desc: "A nutritious mix of dry fruits and nuts bound together with organic jaggery. Perfect for a quick energy boost.",
    ingredients: "Almonds, Cashews, Pistachios, Organic Jaggery, Cardamom, Honey",
    weight: "200g"
  },
  { 
    id: 3, 
    name: "Boneless Chicken Pickle", 
    price: 375, 
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=2670&auto=format&fit=crop", 
    category: "Non-Veg Pickle's",
    desc: "Succulent boneless chicken pieces marinated in a blend of traditional Andhra spices and pickled to perfection.",
    ingredients: "Boneless Chicken, Ginger Garlic Paste, Chili Powder, Lemon Juice, Special Masala Blend, Peanut Oil",
    weight: "250g"
  },
  { 
    id: 4, 
    name: "Prawn's Pickle", 
    price: 500, 
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=2670&auto=format&fit=crop", 
    category: "Non-Veg Pickle's",
    desc: "Premium quality prawns pickled with a rich blend of spices. A true delicacy for seafood lovers.",
    ingredients: "Fresh Prawns, Turmeric, Chili Powder, Mustard Powder, Fenugreek, Vinegar, Oil",
    weight: "250g"
  },
  { 
    id: 5, 
    name: "Beetroot Janthikalu", 
    price: 160, 
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=2540&auto=format&fit=crop", 
    category: "Hot's",
    desc: "Crunchy and vibrant Janthikalu infused with the goodness of beetroot. A healthy twist to a classic snack.",
    ingredients: "Rice Flour, Besan, Beetroot Puree, Ajwain, Sesame Seeds, Salt, Oil",
    weight: "200g"
  },
  { 
    id: 6, 
    name: "Gavvalu (Sweet Shells)", 
    price: 180, 
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=2574&auto=format&fit=crop", 
    category: "Sweet's",
    desc: "Hand-rolled shell-shaped sweets coated in a lustrous jaggery syrup. A crispy and sweet delight.",
    ingredients: "Maida, Jaggery, Ghee, Cardamom, Oil",
    weight: "250g"
  },
  { 
    id: 7, 
    name: "Mango Pickle", 
    price: 220, 
    image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?q=80&w=2670&auto=format&fit=crop", 
    category: "Veg Pickles",
    desc: "The king of all pickles! Traditional Avakaya made with hand-picked green mangoes and strong spices.",
    ingredients: "Raw Mango, Mustard Powder, Chili Powder, Garlic, Salt, Gingelly Oil",
    weight: "500g"
  },
  { 
    id: 8, 
    name: "Sunnundalu", 
    price: 250, 
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=2574&auto=format&fit=crop", 
    category: "Sweet's",
    desc: "Authentic Urad Dal laddu made with pure ghee and jaggery. High in protein and incredibly tasty.",
    ingredients: "Roasted Urad Dal, Pure Ghee, Organic Jaggery, Cardamom",
    weight: "250g"
  }
];

export const categories = [
  "All Products",
  "Veg Pickles",
  "Non-Veg Pickle's",
  "Sweet's",
  "Hot's",
  "Healthy Snacks",
  "Spice's",
  "Powder's"
];
