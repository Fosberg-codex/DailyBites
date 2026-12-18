export type MenuItem = {
  id: string;
  name: string;
  description: string;
  oldPrice: number;
  price: number;
  image?: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
};

export type MenuSection = {
  id: string;
  name: string;
  items: MenuItem[];
};

const img = (photoId: string, file = `pexels-photo-${photoId}.jpeg`) =>
  `https://images.pexels.com/photos/${photoId}/${file}?auto=compress&cs=tinysrgb&w=400`;

const images = {
  friedRice: img("723198"),
  friedRiceChicken: img("1624487"),
  friedRiceAssorted: img("1410235"),
  jollof: img("2474661"),
  jollofChicken: img("1640777"),
  jollofAssorted: img("5835353"),
  pizzaMixed: img("825661"),
  pizzaChicken: img("2147491"),
  pizzaTuna: img("1566837"),
  burger: img("1639557"),
  burgerCombo: img("1633578"),
  noodles: img("1279330"),
  shawarma: img("4958792"),
  shawarmaLarge: img("6419707"),
  fries: img("1583884"),
  friesLoaded: img("1893556"),
  wings: img("60616", "fried-chicken-chicken-fried-crunchy-60616.jpeg"),
  wingsSpicy: img("1051399"),
};

const off = (path: string) =>
  `https://images.openfoodfacts.org/images/products/${path}`;

const commons = (path: string) =>
  `https://thumb.wikimedia.org/wikipedia/commons/thumb/${path}`;

const drinkImages = {
  malta: off("500/021/301/9160/front_fr.3.400.jpg"),
  guinness: commons(
    "7/7e/Good_day_for_a_guinness_%28Unsplash%29.jpg/500px-Good_day_for_a_guinness_%28Unsplash%29.jpg",
  ),
  cokeCan: off("890/176/401/1252/front_en.5.400.jpg"),
  fanta: commons(
    "9/9f/HK_soft_drink_%E8%8A%AC%E9%81%94_Fanta_Orange_Flavoured_Soda_n_metal_can_easy_pull_ring_key_October_2024_R12S_01.jpg/500px-HK_soft_drink_%E8%8A%AC%E9%81%94_Fanta_Orange_Flavoured_Soda_n_metal_can_easy_pull_ring_key_October_2024_R12S_01.jpg",
  ),
  sprite: commons(
    "2/29/A_cup_and_can_of_Sprite.jpg/500px-A_cup_and_can_of_Sprite.jpg",
  ),
  donSimonSmall: off("841/026/165/3013/front_fr.20.400.jpg"),
  donSimonBig: off("841/026/165/7820/front_fr.9.400.jpg"),
  ceres: off("600/124/010/0073/front_fr.8.400.jpg"),
  welch: off("004/180/020/7503/front_en.20.400.jpg"),
  kiss: off("477/007/522/1162/front_it.5.400.jpg"),
  panache: commons("1/1d/Shandy_beer.jpg/500px-Shandy_beer.jpg"),
  coke300: commons(
    "1/19/Coca_Cola_Bottle_%2816807422064%29.jpg/500px-Coca_Cola_Bottle_%2816807422064%29.jpg",
  ),
  coke500: commons("4/4b/Coca-Cola_Bottle.jpg/500px-Coca-Cola_Bottle.jpg"),
  mixFruit: off("600/124/020/0667/front_fr.29.400.jpg"),
  martinellis: off("004/124/402/0102/front_en.10.400.jpg"),
};

// Crossed-out "was" price shown next to the real price (about 20% higher, rounded up to 5).
const wasPrice = (price: number) => Math.ceil((price * 1.2) / 5) * 5;

type ItemInput = Omit<MenuItem, "oldPrice">;

const item = (input: ItemInput): MenuItem => ({
  ...input,
  oldPrice: wasPrice(input.price),
});

const drink = (
  id: string,
  name: string,
  price: number,
  image: string | undefined,
  isJuice = false,
) =>
  item({
    id,
    name,
    description: isJuice
      ? "Refreshing fruit juice, served chilled."
      : "Ice-cold drink, perfect with any meal.",
    price,
    image,
    imageAlt: name,
    imageFit: "contain",
  });

// Sections listed here use a flat GHS markup for the crossed-out price instead of the ~20% default.
const flatMarkupBySection: Record<string, number> = {
  "fried-rice": 5,
  "jollof-rice": 5,
  noodles: 5,
  pizza: 10,
  shawarma: 10,
  "loaded-fries": 10,
};

const baseSections: MenuSection[] = [
  {
    id: "fried-rice",
    name: "Fried Rice",
    items: [
      item({
        id: "fr-regular",
        name: "Regular Pack",
        description: "Tasty fried rice with chicken and mixed vegetables.",
        price: 55,
        image: images.friedRice,
        imageAlt: "Fried rice regular pack",
      }),
      item({
        id: "fr-super",
        name: "Super Pack (Two Chicken)",
        description: "A bigger pack of fried rice served with two pieces of chicken.",
        price: 75,
        image: images.friedRiceChicken,
        imageAlt: "Fried rice super pack with two chicken",
      }),
      item({
        id: "fr-assorted",
        name: "Assorted",
        description: "Fried rice loaded with assorted proteins for a full meal.",
        price: 100,
        image: images.friedRiceAssorted,
        imageAlt: "Assorted fried rice",
      }),
      item({
        id: "fr-kids",
        name: "Kids",
        description: "A smaller fried rice portion made for kids.",
        price: 25,
        image: images.friedRice,
        imageAlt: "Kids fried rice pack",
      }),
    ],
  },
  {
    id: "jollof-rice",
    name: "Jollof Rice",
    items: [
      item({
        id: "jr-regular",
        name: "Regular Pack",
        description: "Smoky Ghana jollof rice cooked in rich tomato sauce.",
        price: 65,
        image: images.jollof,
        imageAlt: "Jollof rice regular pack",
      }),
      item({
        id: "jr-super",
        name: "Super Pack (Two Chicken)",
        description: "Our jollof rice served with two pieces of grilled chicken.",
        price: 85,
        image: images.jollofChicken,
        imageAlt: "Jollof rice super pack with two chicken",
      }),
      item({
        id: "jr-assorted",
        name: "Assorted",
        description: "Jollof rice loaded with assorted proteins for a full meal.",
        price: 110,
        image: images.jollofAssorted,
        imageAlt: "Assorted jollof rice",
      }),
      item({
        id: "jr-kids",
        name: "Kids",
        description: "A smaller jollof rice portion made for kids.",
        price: 25,
        image: images.jollof,
        imageAlt: "Kids jollof rice pack",
      }),
    ],
  },
  {
    id: "pizza",
    name: "Pizza",
    items: [
      item({
        id: "pz-fosman-small",
        name: "Fosman All in 1 Pizza (Small)",
        description: "Chicken, tuna, and beef on one loaded pizza.",
        price: 100,
        image: images.pizzaMixed,
        imageAlt: "Fosman all in 1 pizza",
      }),
      item({
        id: "pz-fosman-medium",
        name: "Fosman All in 1 Pizza (Medium)",
        description: "Chicken, tuna, and beef on one loaded pizza.",
        price: 140,
        image: images.pizzaMixed,
        imageAlt: "Fosman all in 1 pizza",
      }),
      item({
        id: "pz-fosman-family",
        name: "Fosman All in 1 Pizza (Family)",
        description: "Chicken, tuna, and beef on one loaded pizza — big enough to share.",
        price: 250,
        image: images.pizzaMixed,
        imageAlt: "Fosman all in 1 pizza",
      }),
      item({
        id: "pz-kingb-small",
        name: "King B. Chicken Pizza (Small)",
        description: "Chicken, green pepper, and onion.",
        price: 100,
        image: images.pizzaChicken,
        imageAlt: "King B. chicken pizza",
      }),
      item({
        id: "pz-kingb-medium",
        name: "King B. Chicken Pizza (Medium)",
        description: "Chicken, green pepper, and onion.",
        price: 140,
        image: images.pizzaChicken,
        imageAlt: "King B. chicken pizza",
      }),
      item({
        id: "pz-kingb-family",
        name: "King B. Chicken Pizza (Family)",
        description: "Chicken, green pepper, and onion — big enough to share.",
        price: 250,
        image: images.pizzaChicken,
        imageAlt: "King B. chicken pizza",
      }),
      item({
        id: "pz-addapaul-small",
        name: "Addapaul Tuna Pizza (Small)",
        description: "Tuna with BBQ sauce.",
        price: 105,
        image: images.pizzaTuna,
        imageAlt: "Addapaul tuna pizza",
      }),
      item({
        id: "pz-addapaul-medium",
        name: "Addapaul Tuna Pizza (Medium)",
        description: "Tuna with BBQ sauce.",
        price: 140,
        image: images.pizzaTuna,
        imageAlt: "Addapaul tuna pizza",
      }),
      item({
        id: "pz-addapaul-family",
        name: "Addapaul Tuna Pizza (Family)",
        description: "Tuna with BBQ sauce — big enough to share.",
        price: 250,
        image: images.pizzaTuna,
        imageAlt: "Addapaul tuna pizza",
      }),
    ],
  },
  {
    id: "hamburger",
    name: "Hamburger",
    items: [
      item({
        id: "hb-regular",
        name: "Regular Pack",
        description: "Juicy burger with fresh lettuce, tomato, and sauce.",
        price: 45,
        image: images.burger,
        imageAlt: "Burger regular pack",
      }),
      item({
        id: "hb-super",
        name: "Super Pack (Plus Coke)",
        description: "Our burger served with a chilled Coke.",
        price: 50,
        image: images.burgerCombo,
        imageAlt: "Burger super pack with Coke",
      }),
    ],
  },
  {
    id: "noodles",
    name: "Noodles",
    items: [
      item({
        id: "nd-regular",
        name: "Regular Pack",
        description: "Assorted noodles with sausage, mixed chicken, and actual chicken.",
        price: 60,
        image: images.noodles,
        imageAlt: "Assorted noodles regular pack",
      }),
      item({
        id: "nd-kids",
        name: "Kids",
        description: "A smaller noodles portion made for kids.",
        price: 30,
        image: images.noodles,
        imageAlt: "Kids noodles pack",
      }),
    ],
  },
  {
    id: "loaded-fries",
    name: "Loaded Fries",
    items: [
      item({
        id: "lf-small",
        name: "Small",
        description: "Crispy fries loaded with tasty toppings.",
        price: 75,
        image: images.fries,
        imageAlt: "Small loaded fries",
      }),
      item({
        id: "lf-medium",
        name: "Medium",
        description: "Crispy fries loaded with tasty toppings.",
        price: 100,
        image: images.friesLoaded,
        imageAlt: "Medium loaded fries",
      }),
      item({
        id: "lf-large",
        name: "Large",
        description: "A big serving of crispy fries loaded with tasty toppings.",
        price: 120,
        image: images.friesLoaded,
        imageAlt: "Large loaded fries",
      }),
    ],
  },
  {
    id: "shawarma",
    name: "Shawarma",
    items: [
      item({
        id: "sw-small",
        name: "Small",
        description: "Chicken shawarma wrapped with fresh veggies and creamy sauce.",
        price: 40,
        image: images.shawarma,
        imageAlt: "Small shawarma",
      }),
      item({
        id: "sw-medium",
        name: "Medium",
        description: "Chicken shawarma wrapped with fresh veggies and creamy sauce.",
        price: 50,
        image: images.shawarma,
        imageAlt: "Medium shawarma",
      }),
      item({
        id: "sw-large",
        name: "Large",
        description: "A big shawarma packed with chicken, veggies, and creamy sauce.",
        price: 70,
        image: images.shawarmaLarge,
        imageAlt: "Large shawarma",
      }),
    ],
  },
  {
    id: "chicken-wings",
    name: "Chicken Wings",
    items: [
      item({
        id: "cw-regular",
        name: "Regular",
        description: "Crispy, golden chicken wings.",
        price: 45,
        image: images.wings,
        imageAlt: "Regular chicken wings",
      }),
      item({
        id: "cw-borssu",
        name: "Borssu",
        description: "Our special Borssu chicken wings.",
        price: 55,
        image: images.wingsSpicy,
        imageAlt: "Borssu chicken wings",
      }),
    ],
  },
  {
    id: "drinks",
    name: "Drinks",
    items: [
      drink("dr-spinoff-can", "Spinoff Can", 26, undefined),
      drink("dr-can-malt", "Can Malt", 17, drinkImages.malta),
      drink("dr-can-malt-short", "Can Malt Short", 15, drinkImages.malta),
      drink("dr-can-guinness", "Can Guinness", 24.5, drinkImages.guinness),
      drink("dr-can-coke", "Can Coke", 13, drinkImages.cokeCan),
      drink("dr-can-fanta", "Can Fanta", 13, drinkImages.fanta),
      drink("dr-can-sprite", "Can Sprite", 13, drinkImages.sprite),
      drink("dr-fanmax", "FanMax", 14, undefined),
      drink("dr-don-simon-ss", "Don Simon s/s", 23, drinkImages.donSimonSmall, true),
      drink("dr-don-simon-bs", "Don Simon b/s", 38, drinkImages.donSimonBig, true),
      drink("dr-ceres", "Ceres 100%", 47, drinkImages.ceres, true),
      drink("dr-welch", "Welch 100%", 51, drinkImages.welch, true),
      drink("dr-kiss", "Kiss", 29, drinkImages.kiss),
      drink("dr-panache", "Panache", 16.5, drinkImages.panache),
      drink("dr-coke-300", "Coke 300ml", 10.8, drinkImages.coke300),
      drink("dr-coke-500", "Coke 500ml", 13, drinkImages.coke500),
      drink("dr-mix-fruit", "Mix Fruit", 19.5, drinkImages.mixFruit, true),
      drink("dr-martilenis", "Martilenis", 39, drinkImages.martinellis, true),
    ],
  },
];

export const menuSections: MenuSection[] = baseSections.map((section) => {
  const markup = flatMarkupBySection[section.id];
  if (markup === undefined) return section;

  return {
    ...section,
    items: section.items.map((menuItem) => ({
      ...menuItem,
      oldPrice: menuItem.price + markup,
    })),
  };
});
