export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  popular?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
}

export const categories: Category[] = [
  { id: "vapes", name: "Vapes" },
  { id: "liquidos", name: "Liquidos" },
  { id: "coils", name: "Coils" },
  { id: "hookah", name: "Hookah" },
  { id: "accesorios", name: "Accesorios" },
];

export const products: Product[] = [
  {
    id: "pod-aer",
    name: "Pod AER Mint Ice",
    description: "Vape desechable 2500 puffs, nicotina 5%, sabor menta",
    price: 320,
    image: "/products/vape-pod.jpg",
    category: "vapes",
    stock: 45,
    popular: true,
  },
  {
    id: "mod-pro",
    name: "Box Mod Pro 100W",
    description: "Mod 100W, pantalla OLED, chip inteligente",
    price: 1100,
    image: "/products/vape-mod.jpg",
    category: "vapes",
    stock: 18,
    popular: true,
  },
  {
    id: "e-liquid-mint",
    name: "Polar Spearmint 60ml",
    description: "E-Liquid menta polar, 2mg nicotina",
    price: 260,
    image: "/products/e-liquid.jpg",
    category: "liquidos",
    stock: 50,
  },
  {
    id: "e-liquid-berry",
    name: "Berry Bliss 60ml",
    description: "E-Liquid sabor berries, 2mg nicotina",
    price: 260,
    image: "/products/e-liquid.jpg",
    category: "liquidos",
    stock: 38,
    popular: true,
  },
  {
    id: "mesh-coils",
    name: "Mesh Coils 0.15ohm (5pk)",
    description: "Resistencias mesh de alta calidad, 5 unidades",
    price: 170,
    image: "/products/coils.jpg",
    category: "coils",
    stock: 65,
    popular: true,
  },
  {
    id: "shisha-mix",
    name: "Al Fakher Surtido",
    description: "Tabaco shisha, 4 sabores: mint, grape, watermelon, blueberry",
    price: 420,
    image: "/products/shisha.jpg",
    category: "hookah",
    stock: 22,
    popular: true,
  },
  {
    id: "charcoal",
    name: "Carbon Coco 1kg",
    description: "Carbon natural de coco, 72 cubos para hookah",
    price: 300,
    image: "/products/charcoal.jpg",
    category: "hookah",
    stock: 35,
  },
  {
    id: "battery",
    name: "Sony VTC6 18650",
    description: "Bateria 3000mAh 30A alta descarga",
    price: 210,
    image: "/products/battery.jpg",
    category: "accesorios",
    stock: 55,
  },
  {
    id: "drip-tips",
    name: "Drip Tips Resin (3pk)",
    description: "Boquillas 810 en resina, 3 colores variados",
    price: 170,
    image: "/products/drip-tips.jpg",
    category: "accesorios",
    stock: 40,
  },
];
