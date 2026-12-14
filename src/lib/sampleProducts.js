// src/lib/sampleProducts.js
//
// TEMPORARY fake products so we can build the homepage before Firestore.
// Same field names we plan to use in the real "products" collection.
// We delete this file when real data is connected.

export const sampleProducts = [
  {
    id: "p1",
    title: "Vintage Levi's denim jacket",
    price: 1299,
    size: "M",
    category: "Denim",
    status: "available",
    images: ["https://placehold.co/600x750?text=Denim+Jacket"],
  },
  {
    id: "p2",
    title: "Oversized graphic tee",
    price: 499,
    size: "L",
    category: "Tops",
    status: "available",
    images: ["https://placehold.co/600x750?text=Graphic+Tee"],
  },
  {
    id: "p3",
    title: "Washed black cap",
    price: 349,
    size: "Free size",
    category: "Caps",
    status: "sold",
    images: ["https://placehold.co/600x750?text=Black+Cap"],
  },
  {
    id: "p4",
    title: "High-waist straight jeans",
    price: 899,
    size: "S",
    category: "Denim",
    status: "available",
    images: ["https://placehold.co/600x750?text=Jeans"],
  },
];