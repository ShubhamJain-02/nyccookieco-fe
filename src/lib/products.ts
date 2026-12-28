import addonMilkGift from "@/assets/addon-milk-gift.webp.asset.json";
import brownieCaramel from "@/assets/brownie-caramel.webp.asset.json";
import brownieFudge from "@/assets/brownie-fudge.webp.asset.json";
import cookieBirthday from "@/assets/cookie-birthday.webp.asset.json";
import cookieDoubleChocolate from "@/assets/cookie-double-chocolate.webp.asset.json";
import heroCookie from "@/assets/hero-cookie.webp.asset.json";
import tinMidnight from "@/assets/tin-midnight.webp.asset.json";
import tinRedVelvet from "@/assets/tin-red-velvet.webp.asset.json";

export const heroPosterUrl = heroCookie.url;

export type CategoryId = "cookie-tins" | "brownie-tins" | "cookies" | "add-ons";

export type ProductVariant = {
  id: string;
  label: string;
  weight: string;
  price: number;
};

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  badge: string | null;
  bestseller: boolean;
  variants: ProductVariant[];
  ingredients: string;
  allergens: string;
};

export type Category = {
  id: CategoryId;
  name: string;
  kicker: string;
  description: string;
  theme: "cream" | "burgundy" | "butter" | "chocolate";
};

export const categories: Category[] = [
  {
    id: "cookie-tins",
    name: "COOKIE TINS",
    kicker: "THE GIFT THAT GETS OPENED FIRST",
    description: "Big cookies. Keepsake tins. Zero chance of leftovers.",
    theme: "cream",
  },
  {
    id: "brownie-tins",
    name: "BROWNIE TINS",
    kicker: "DARK, FUDGY, DEEPLY SERIOUS",
    description: "Crackly tops and molten middles, packed for maximum impact.",
    theme: "burgundy",
  },
  {
    id: "cookies",
    name: "COOKIES",
    kicker: "ONE IS NEVER THE PLAN",
    description: "Thick, gooey and unapologetically loaded. Grab your favourite.",
    theme: "butter",
  },
  {
    id: "add-ons",
    name: "ADD-ONS",
    kicker: "THE LITTLE EXTRA THINGS",
    description: "Cold milk, gift notes and finishing touches for a proper delivery.",
    theme: "chocolate",
  },
];

export const products: Product[] = [
  {
    id: "midnight-chocolate-cookie-tin",
    name: "Midnight Chocolate Tin",
    category: "cookie-tins",
    description: "Dark chocolate chunks, brown butter and a little sea salt.",
    longDescription:
      "Our after-dark classic: thick brown-butter cookies loaded with dark chocolate chunks and finished with flaky salt. Packed in a reusable matte-black tin.",
    image: tinMidnight.url,
    imageAlt: "Chocolate chunk cookies in a matte-black gift tin",
    badge: "BESTSELLER",
    bestseller: true,
    variants: [
      { id: "six", label: "6 cookies", weight: "600 g", price: 749 },
      { id: "twelve", label: "12 cookies", weight: "1.2 kg", price: 1399 },
    ],
    ingredients: "Wheat flour, butter, dark chocolate, brown sugar, eggs, cocoa, sea salt.",
    allergens: "Contains wheat, milk and egg. Made in a kitchen that handles nuts.",
  },
  {
    id: "red-velvet-cookie-tin",
    name: "Red Velvet Tin",
    category: "cookie-tins",
    description: "Cocoa-rich red cookies with white chocolate pockets.",
    longDescription:
      "Deep red, soft-centred and packed with white chocolate. A dramatic little tin for birthdays, thank-yous and completely ordinary Tuesdays.",
    image: tinRedVelvet.url,
    imageAlt: "Red velvet cookies with white chocolate in a cream tin",
    badge: "CUSTOMER FAVOURITE",
    bestseller: true,
    variants: [
      { id: "six", label: "6 cookies", weight: "600 g", price: 799 },
      { id: "twelve", label: "12 cookies", weight: "1.2 kg", price: 1499 },
    ],
    ingredients: "Wheat flour, butter, white chocolate, sugar, eggs, cocoa, vanilla.",
    allergens: "Contains wheat, milk and egg. Made in a kitchen that handles nuts.",
  },
  {
    id: "the-big-mix-cookie-tin",
    name: "The Big Mix Tin",
    category: "cookie-tins",
    description: "A crowd-pleasing mix of our most-loved cookie flavours.",
    longDescription:
      "Can’t pick a favourite? Don’t. The Big Mix brings together chocolate chunk, red velvet and double chocolate in one generous gift tin.",
    image: heroCookie.url,
    imageAlt: "A plate of thick chocolate chunk cookies",
    badge: "THE CROWD-PLEASER",
    bestseller: false,
    variants: [
      { id: "eight", label: "8 cookies", weight: "800 g", price: 999 },
      { id: "sixteen", label: "16 cookies", weight: "1.6 kg", price: 1799 },
    ],
    ingredients: "Wheat flour, butter, chocolate, sugar, eggs, cocoa, vanilla, sea salt.",
    allergens: "Contains wheat, milk and egg. Made in a kitchen that handles nuts.",
  },
  {
    id: "fudgy-brownie-tin",
    name: "The Fudgy Brownie Tin",
    category: "brownie-tins",
    description: "Crackly tops, dark cocoa and unreasonably fudgy centres.",
    longDescription:
      "Dense, dark and deliberately messy. These brownies have shiny crackly tops and soft centres that make slicing them feel almost unreasonable.",
    image: brownieFudge.url,
    imageAlt: "Thick fudgy chocolate brownies in a dark tin",
    badge: "BESTSELLER",
    bestseller: true,
    variants: [
      { id: "six", label: "6 brownies", weight: "720 g", price: 699 },
      { id: "twelve", label: "12 brownies", weight: "1.44 kg", price: 1299 },
    ],
    ingredients: "Dark chocolate, butter, wheat flour, sugar, eggs, cocoa, vanilla.",
    allergens: "Contains wheat, milk and egg. Made in a kitchen that handles nuts.",
  },
  {
    id: "salted-caramel-brownie-tin",
    name: "Salted Caramel Brownie Tin",
    category: "brownie-tins",
    description: "Fudgy brownies, glossy caramel and flakes of sea salt.",
    longDescription:
      "Our fudgy brownie base gets a glossy caramel swirl and a proper hit of sea salt. Sweet, bitter, salty — the whole situation.",
    image: brownieCaramel.url,
    imageAlt: "Salted caramel brownies in a cream gift box",
    badge: "SALTED & LOADED",
    bestseller: true,
    variants: [
      { id: "six", label: "6 brownies", weight: "750 g", price: 799 },
      { id: "twelve", label: "12 brownies", weight: "1.5 kg", price: 1499 },
    ],
    ingredients: "Dark chocolate, caramel, butter, wheat flour, sugar, eggs, sea salt.",
    allergens: "Contains wheat, milk and egg. Made in a kitchen that handles nuts.",
  },
  {
    id: "espresso-brownie-tin",
    name: "Espresso Brownie Tin",
    category: "brownie-tins",
    description: "Dark chocolate brownies with a bold espresso kick.",
    longDescription:
      "For the coffee person who always orders dessert. Roasted espresso deepens the dark chocolate without turning these into cake.",
    image: brownieFudge.url,
    imageAlt: "Dark chocolate espresso brownies with crackly tops",
    badge: "COFFEE BREAK, UPGRADED",
    bestseller: false,
    variants: [
      { id: "six", label: "6 brownies", weight: "720 g", price: 749 },
      { id: "twelve", label: "12 brownies", weight: "1.44 kg", price: 1399 },
    ],
    ingredients: "Dark chocolate, butter, wheat flour, sugar, eggs, espresso, cocoa.",
    allergens: "Contains wheat, milk and egg. Made in a kitchen that handles nuts.",
  },
  {
    id: "classic-chocolate-chunk-cookie",
    name: "Classic Chocolate Chunk",
    category: "cookies",
    description: "The original: crisp edges, gooey middle, big chocolate.",
    longDescription:
      "A thick, brown-butter cookie with crisp edges, a soft centre and more dark chocolate than strictly necessary. Best slightly warm.",
    image: heroCookie.url,
    imageAlt: "Chocolate chunk cookies on a burgundy plate",
    badge: "THE ORIGINAL",
    bestseller: true,
    variants: [
      { id: "single", label: "1 cookie", weight: "100 g", price: 199 },
      { id: "four", label: "Box of 4", weight: "400 g", price: 699 },
    ],
    ingredients: "Wheat flour, butter, dark chocolate, brown sugar, eggs, sea salt.",
    allergens: "Contains wheat, milk and egg. Made in a kitchen that handles nuts.",
  },
  {
    id: "double-chocolate-cookie",
    name: "Double Chocolate",
    category: "cookies",
    description: "A dark cocoa cookie with a soft, brownie-like centre.",
    longDescription:
      "Somewhere between a cookie and a brownie, in the best possible way. Dark cocoa, melted chocolate chunks and a centre that stays soft.",
    image: cookieDoubleChocolate.url,
    imageAlt: "Double chocolate cookie broken open on a yellow plate",
    badge: "DARK & FUDGY",
    bestseller: false,
    variants: [
      { id: "single", label: "1 cookie", weight: "110 g", price: 219 },
      { id: "four", label: "Box of 4", weight: "440 g", price: 749 },
    ],
    ingredients: "Wheat flour, butter, dark chocolate, cocoa, sugar, eggs, vanilla.",
    allergens: "Contains wheat, milk and egg. Made in a kitchen that handles nuts.",
  },
  {
    id: "birthday-cake-cookie",
    name: "Birthday Cake Cookie",
    category: "cookies",
    description: "White chocolate, vanilla and a confetti of sprinkles.",
    longDescription:
      "No birthday required. A golden vanilla cookie loaded with white chocolate and just enough sprinkles to make the day feel like an occasion.",
    image: cookieBirthday.url,
    imageAlt: "Birthday cake cookie with white chocolate and sprinkles",
    badge: "PARTY SLICE",
    bestseller: false,
    variants: [
      { id: "single", label: "1 cookie", weight: "110 g", price: 229 },
      { id: "four", label: "Box of 4", weight: "440 g", price: 799 },
    ],
    ingredients: "Wheat flour, butter, white chocolate, sugar, eggs, vanilla, sprinkles.",
    allergens: "Contains wheat, milk and egg. May contain soy. Made in a kitchen that handles nuts.",
  },
  {
    id: "red-velvet-cookie",
    name: "Red Velvet Cookie",
    category: "cookies",
    description: "Soft cocoa cookie, white chocolate, dramatic red centre.",
    longDescription:
      "Our red velvet favourite, minus the tin. Soft, cocoa-rich and studded with white chocolate chunks that melt into every bite.",
    image: tinRedVelvet.url,
    imageAlt: "Red velvet cookies with white chocolate chunks",
    badge: null,
    bestseller: false,
    variants: [
      { id: "single", label: "1 cookie", weight: "100 g", price: 219 },
      { id: "four", label: "Box of 4",    weight: "400 g", price: 749 },
    ],
    ingredients: "Wheat flour, butter, white chocolate, sugar, eggs, cocoa, vanilla.",
    allergens: "Contains wheat, milk and egg. Made in a kitchen that handles nuts.",
  },
  {
    id: "cold-milk",
    name: "Cold Milk",
    category: "add-ons",
    description: "A little glass bottle. A very necessary supporting act.",
    longDescription:
      "Cold milk in a little glass bottle, because cookies deserve a proper supporting act. Add one per person — or don’t share.",
    image: addonMilkGift.url,
    imageAlt: "A small glass bottle of milk with a burgundy ribbon",
    badge: "THE CLASSIC PAIRING",
    bestseller: false,
    variants: [{ id: "single", label: "1 bottle", weight: "250 ml", price: 99 }],
    ingredients: "Pasteurised milk.",
    allergens: "Contains milk.",
  },
  {
    id: "handwritten-gift-note",
    name: "Handwritten Gift Note",
    category: "add-ons",
    description: "Your message, written by a human, on a cream card.",
    longDescription:
      "Add a short message and we’ll turn it into a handwritten note on a cream card. Sweet, funny or mildly unhinged — your call.",
    image: addonMilkGift.url,
    imageAlt: "A blank cream gift card with a burgundy ribbon",
    badge: "MAKE IT PERSONAL",
    bestseller: false,
    variants: [{ id: "single", label: "1 card", weight: "1 unit", price: 49 }],
    ingredients: "Blank cream card and envelope.",
    allergens: "Not applicable.",
  },
  {
    id: "burgundy-ribbon-wrap",
    name: "Burgundy Ribbon Wrap",
    category: "add-ons",
    description: "The finishing touch for a very good-looking gift.",
    longDescription:
      "We’ll finish your tin with a deep burgundy satin ribbon, ready for gifting. No wrapping-paper wrestling required.",
    image: tinMidnight.url,
    imageAlt: "A cookie tin with a deep burgundy satin ribbon",
    badge: "FINISHING TOUCH",
    bestseller: false,
    variants: [{ id: "single", label: "1 wrap", weight: "1 unit", price: 79 }],
    ingredients: "Satin ribbon.",
    allergens: "Not applicable.",
  },
];

export function getProduct(productId: string): Product | undefined {
  return products.find((product) => product.id === productId);
}

export function getProductsByCategory(categoryId: CategoryId): Product[] {
  return products.filter((product) => product.category === categoryId);
}

export function getRelatedProducts(product: Product): Product[] {
  return products
    .filter((candidate) => candidate.category === product.category && candidate.id !== product.id)
    .slice(0, 3);
}

export function getVariant(product: Product, variantId: string): ProductVariant | undefined {
  return product.variants.find((variant) => variant.id === variantId);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export const bestsellers = products.filter((product) => product.bestseller).slice(0, 5);
