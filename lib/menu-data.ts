export type MenuItem = {
  id: string;
  name: string;
  description: string;
  oldPrice: number;
  price: number;
  image: string;
  imageAlt: string;
};

export type MenuSection = {
  id: string;
  name: string;
  items: MenuItem[];
};

export const menuSections: MenuSection[] = [
  {
    id: "fried-rice",
    name: "Fried Rice",
    items: [
      {
        id: "fr-regular",
        name: "Fried Rice Regular",
        description:
          "Classic Ghanaian-style fried rice with mixed veggies, egg, and savory seasoning.",
        oldPrice: 75,
        price: 60,
        image:
          "https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Plate of fried rice",
      },
      {
        id: "fr-super",
        name: "Fried Rice Super Pack",
        description:
          "Generous portion with chicken, veggies, and extra egg — perfect for a full meal.",
        oldPrice: 110,
        price: 90,
        image:
          "https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Bowl of fried rice with vegetables",
      },
      {
        id: "fr-special",
        name: "Special Fried Rice",
        description:
          "Loaded with shrimp, chicken, and spring onions for a richer, bolder bite.",
        oldPrice: 135,
        price: 110,
        image:
          "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Special fried rice dish",
      },
    ],
  },
  {
    id: "jollof-rice",
    name: "Jollof Rice",
    items: [
      {
        id: "jr-regular",
        name: "Jollof Rice Regular",
        description:
          "Smoky party-style jollof rice simmered in tomato sauce and spices.",
        oldPrice: 70,
        price: 55,
        image:
          "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Bowl of jollof rice",
      },
      {
        id: "jr-super",
        name: "Jollof Super Pack",
        description:
          "Hearty jollof with grilled chicken and salad — a DailyBites favourite.",
        oldPrice: 105,
        price: 85,
        image:
          "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Jollof rice with chicken",
      },
      {
        id: "jr-party",
        name: "Party Jollof Bowl",
        description:
          "Extra-smoky jollof with beef kebab and plantain on the side.",
        oldPrice: 125,
        price: 100,
        image:
          "https://images.pexels.com/photos/5835353/pexels-photo-5835353.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Party jollof rice bowl",
      },
    ],
  },
  {
    id: "pizza",
    name: "Pizza",
    items: [
      {
        id: "pz-margherita",
        name: "Margherita Pizza",
        description:
          "Fresh mozzarella, tomato sauce, and basil on a crisp hand-tossed base.",
        oldPrice: 90,
        price: 70,
        image:
          "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Margherita pizza",
      },
      {
        id: "pz-pepperoni",
        name: "Pepperoni Feast",
        description:
          "Loaded with pepperoni, mozzarella, and a hint of chilli oil.",
        oldPrice: 120,
        price: 95,
        image:
          "https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Pepperoni pizza",
      },
      {
        id: "pz-bbq",
        name: "BBQ Chicken Pizza",
        description:
          "Tangy BBQ sauce, grilled chicken, red onions, and melted cheese.",
        oldPrice: 130,
        price: 105,
        image:
          "https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "BBQ chicken pizza",
      },
    ],
  },
  {
    id: "hamburger",
    name: "Hamburger",
    items: [
      {
        id: "hb-classic",
        name: "Classic Burger",
        description:
          "Juicy beef patty, lettuce, tomato, pickles, and house sauce.",
        oldPrice: 80,
        price: 65,
        image:
          "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Classic hamburger",
      },
      {
        id: "hb-cheese",
        name: "Cheese Burger",
        description:
          "Double cheese melt with caramelised onions and crispy lettuce.",
        oldPrice: 95,
        price: 75,
        image:
          "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Cheeseburger",
      },
      {
        id: "hb-double",
        name: "Double Stack Burger",
        description:
          "Two beef patties, cheese, bacon bits, and DailyBites special sauce.",
        oldPrice: 135,
        price: 110,
        image:
          "https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Double stack burger",
      },
    ],
  },
  {
    id: "loaded-fries",
    name: "Loaded Fries",
    items: [
      {
        id: "lf-cheese",
        name: "Cheese Loaded Fries",
        description:
          "Crispy fries smothered in melted cheese sauce and herbs.",
        oldPrice: 55,
        price: 45,
        image:
          "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Cheese loaded fries",
      },
      {
        id: "lf-chicken",
        name: "Chicken Loaded Fries",
        description:
          "Fries topped with spicy chicken strips, cheese, and mayo drizzle.",
        oldPrice: 90,
        price: 70,
        image:
          "https://images.pexels.com/photos/1893556/pexels-photo-1893556.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Chicken loaded fries",
      },
      {
        id: "lf-supreme",
        name: "Supreme Loaded Fries",
        description:
          "The full load — beef mince, cheese, jalapeños, and sour cream.",
        oldPrice: 110,
        price: 90,
        image:
          "https://images.pexels.com/photos/4676401/pexels-photo-4676401.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Supreme loaded fries",
      },
    ],
  },
  {
    id: "shawarma",
    name: "Shawarma",
    items: [
      {
        id: "sw-chicken",
        name: "Chicken Shawarma",
        description:
          "Marinated chicken, garlic sauce, pickles, and fresh veggies in soft wrap.",
        oldPrice: 65,
        price: 50,
        image:
          "https://images.pexels.com/photos/4958792/pexels-photo-4958792.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Chicken shawarma wrap",
      },
      {
        id: "sw-beef",
        name: "Beef Shawarma",
        description:
          "Tender beef shawarma with tahini, onions, and crispy fries inside.",
        oldPrice: 75,
        price: 60,
        image:
          "https://images.pexels.com/photos/5779364/pexels-photo-5779364.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Beef shawarma",
      },
      {
        id: "sw-special",
        name: "Special Mix Shawarma",
        description:
          "Chicken and beef mix with extra garlic sauce and chilli — bold and filling.",
        oldPrice: 100,
        price: 80,
        image:
          "https://images.pexels.com/photos/6419707/pexels-photo-6419707.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Special mix shawarma",
      },
    ],
  },
  {
    id: "chicken-wings",
    name: "Chicken Wings",
    items: [
      {
        id: "cw-regular",
        name: "Wings Regular (6pcs)",
        description:
          "Crispy fried wings tossed in your choice of mild or hot sauce.",
        oldPrice: 70,
        price: 55,
        image:
          "https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Fried chicken wings",
      },
      {
        id: "cw-super",
        name: "Wings Super Pack (10pcs)",
        description:
          "A bigger share of golden wings with ranch dip on the side.",
        oldPrice: 110,
        price: 90,
        image:
          "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Plate of chicken wings",
      },
      {
        id: "cw-bbq",
        name: "BBQ Glazed Wings",
        description:
          "Sticky BBQ-glazed wings with sesame seeds and a smoky finish.",
        oldPrice: 95,
        price: 75,
        image:
          "https://images.pexels.com/photos/1051399/pexels-photo-1051399.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "BBQ glazed chicken wings",
      },
    ],
  },
  {
    id: "drinks",
    name: "Drinks",
    items: [
      {
        id: "dr-coke",
        name: "Coca-Cola",
        description: "Chilled classic Coke — the perfect pairing for any meal.",
        oldPrice: 15,
        price: 10,
        image:
          "https://images.pexels.com/photos/50593/coca-cola-cold-drink-soft-drink-coke-50593.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Coca-Cola soft drink",
      },
      {
        id: "dr-fresh",
        name: "Fresh Orange Juice",
        description: "Freshly squeezed orange juice, served cold.",
        oldPrice: 28,
        price: 20,
        image:
          "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Fresh orange juice",
      },
      {
        id: "dr-smoothie",
        name: "Mango Smoothie",
        description: "Creamy mango blend — sweet, thick, and refreshing.",
        oldPrice: 35,
        price: 25,
        image:
          "https://images.pexels.com/photos/775032/pexels-photo-775032.jpeg?auto=compress&cs=tinysrgb&w=400",
        imageAlt: "Mango smoothie",
      },
    ],
  },
];
