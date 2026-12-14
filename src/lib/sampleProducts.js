// src/lib/sampleProducts.js
//
// TEMPORARY fake products so we can build the homepage before Firestore.
// Same field names we plan to use in the real "products" collection.
// We delete this file when real data is connected.

export const sampleProducts = [
  {
    id: "p1",
    title: "Teak coaster set",
    price: 499,
    negotiable: true,
    category: "Kitchen",
    material: "Teak",
    dimensions: "10 x 10 cm",
    status: "available",
    images: ["https://placehold.co/600x750?text=Coasters"],
  },
  {
    id: "p2",
    title: "Small trinket box",
    price: 799,
    negotiable: false,
    category: "Decor",
    material: "Sheesham",
    dimensions: "12 x 8 x 6 cm",
    status: "available",
    images: ["https://placehold.co/600x750?text=Trinket+Box"],
  },
  {
    id: "p3",
    title: "Carved pen stand",
    price: 349,
    negotiable: true,
    category: "Desk",
    material: "Mango wood",
    dimensions: "9 x 9 x 10 cm",
    status: "sold",
    images: ["https://placehold.co/600x750?text=Pen+Stand"],
  },
  {
    id: "p4",
    title: "Wooden phone stand",
    price: 399,
    negotiable: false,
    category: "Desk",
    material: "Teak",
    dimensions: "11 x 8 cm",
    status: "available",
    images: ["https://placehold.co/600x750?text=Phone+Stand"],
  },
];