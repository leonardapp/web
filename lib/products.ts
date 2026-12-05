
export type ProductCategory = "self-service-kiosk" | "pos-hardware" | "kitchen-display";

export interface Product {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  category: ProductCategory;
  price: number;
  stock: number;
  vat: number;
  availability: "in-stock" | "made-to-order";
  leadTime?: string;
}

export const products: Product[] = [
  {
    id: 1,
    slug: "kiosk-slim",
    title: "Kiosk Slim",
    subtitle: '32" Wall Mounted Self-Service Kiosk',
    description:
      "A space-saving self-service ordering kiosk designed for restaurants, cafés and fast food businesses, fully integrated with the HOXXES ecosystem.",
    image: "https://hoxxes.app/images/kiosk1.png",
    category: "self-service-kiosk",
    price: 1185,
    stock: 5,
    vat: 18,
    availability: "in-stock",
    leadTime: "Up to 2 Months",
  },
  {
    id: 2,
    slug: "pos-terminal",
    title: "POS Terminal",
    subtitle: "Enterprise Dual Screen POS",
    description:
      "An Android dual-screen POS terminal for managing sales and daily operations in restaurants, cafés and other food service businesses.",
    image: "https://hoxxes.app/images/POS.png",
    category: "pos-hardware",
    price: 677,
    stock: 0,
    vat: 18,
    availability: "in-stock",
    leadTime: "Up to 2 Months",
  },
  {
    id: 3,
    slug: "pos-terminal-single",
    title: "POS Terminal",
    subtitle: "Single-Screen POS",
    description:
      "An Android single-screen POS terminal designed for food and beverage business operations within the HOXXES ecosystem.",
    image: "https://hoxxes.app/images/pos-single1.png",
    category: "pos-hardware",
    price: 507,
    stock: 0,
    vat: 18,
    availability: "in-stock",
    leadTime: "Up to 2 Months",
  },
  {
    id: 4,
    slug: "kds-display",
    title: "Kitchen Display System",
    subtitle: 'Touch Display 21.5" Android',
    description:
      "A recommended Android touchscreen display for the HOXXES Kitchen Display System, supporting digital kitchen order management.",
    image: "https://hoxxes.app/images/kds-allnet.png",
    category: "kitchen-display",
    price: 550,
    stock: 0,
    vat: 18,
    availability: "in-stock",
    leadTime: "Up to 2 Months",
  },
];
