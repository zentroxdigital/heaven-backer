export type FaqCategory = "Orders & Delivery" | "Custom Cakes" | "Outlets & Quality";

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES: ("All" | FaqCategory)[] = [
  "All",
  "Orders & Delivery",
  "Custom Cakes",
  "Outlets & Quality",
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Orders & Delivery",
    question: "How can I place an order from Heaven Bakers?",
    answer:
      "You can browse our menu online to explore available items, reach out through our Contact page for custom or bulk orders, or visit any of our nearest showrooms directly.",
  },
  {
    id: "faq-2",
    category: "Orders & Delivery",
    question: "Do you offer home delivery across Feni City?",
    answer:
      "Yes, we offer fast home delivery across Feni City so your cakes, pastries, and treats arrive fresh and carefully packed.",
  },
  {
    id: "faq-3",
    category: "Custom Cakes",
    question: "How far in advance should I order a custom birthday or celebration cake?",
    answer:
      "For custom-designed, themed, or multi-tier celebration cakes, we recommend placing your order at least 24 to 48 hours in advance so our bakers can prepare everything with care.",
  },
  {
    id: "faq-4",
    category: "Custom Cakes",
    question: "Can I request specific flavors, messages, or design themes?",
    answer:
      "Absolutely. You can share your preferred flavor, occasion, size, and message or theme through our Custom Order / Contact page, and our team will help tailor it to your celebration.",
  },
  {
    id: "faq-5",
    category: "Outlets & Quality",
    question: "Are your cakes, pastries, and savory items made fresh daily?",
    answer:
      "Yes. Quality, taste, and consistency are at the core of Heaven Bakers—we focus on fresh ingredients and daily preparation so every bite feels handcrafted.",
  },
  {
    id: "faq-6",
    category: "Outlets & Quality",
    question: "Where can I find your showrooms and contact numbers?",
    answer:
      "We operate multiple showrooms across Feni and nearby areas—including B.M Showroom, CBS Showroom, Chhagalnaiya Showroom, Baroiyarhat Showroom, Zorargonj Showroom, Mithachora Showroom, Abu Torab Showroom, Mirsharai Showroom, and Sonagazi Showroom. Check our Branches / Outlet Directory page for exact phone numbers.",
  },
  {
    id: "faq-7",
    category: "Orders & Delivery",
    question: "Can I place a bulk order for events, offices, or family gatherings?",
    answer:
      "Yes, we welcome bulk and event orders. Please contact us ahead of time with your estimated quantity and delivery date so we can plan smooth preparation and delivery.",
  },
];