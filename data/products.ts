import type { Product } from '../types'

export const products: Product[] = [
  {
    id: 1,
    name: "Mere Organice Proaspete",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop",
    rating: 4.8,
    manufacturer: "Linela",
    stock: 50,
    description: "Mere organice proaspete culese din livezi locale",
    category: "Fructe"
  },
  {
    id: 2,
    name: "Pâine Integrală",
    price: 3.49,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop",
    rating: 4.6,
    manufacturer: "Franzeluța",
    stock: 25,
    description: "Pâine proaspătă integrală cu semințe",
    category: "Brutărie"
  },
  {
    id: 3,
    name: "Lapte Proaspăt",
    price: 2.99,
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop",
    rating: 4.7,
    manufacturer: "JLC",
    stock: 30,
    description: "Lapte pur organic de la vaci hrănite cu iarbă",
    category: "Lactate"
  },
  {
    id: 4,
    name: "Morcovi Organici",
    price: 2.49,
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop",
    rating: 4.5,
    manufacturer: "Agroprod",
    stock: 40,
    description: "Morcovi dulci organici bogați în vitamine",
    category: "Legume"
  },
  {
    id: 5,
    name: "Ouă de la Găini Libere",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop",
    rating: 4.9,
    manufacturer: "Avicola",
    stock: 60,
    description: "Ouă proaspete de la găini crescute în libertate",
    category: "Lactate"
  },
  {
    id: 6,
    name: "File de Somon Sălbatic",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=400&fit=crop",
    rating: 4.8,
    manufacturer: "Pescăruș",
    stock: 15,
    description: "File premium de somon sălbatic prins",
    category: "Fructe de Mare"
  },
  {
    id: 7,
    name: "Banane Organice",
    price: 1.99,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop",
    rating: 4.4,
    manufacturer: "Fructex",
    stock: 75,
    description: "Banane dulci organice din Ecuador",
    category: "Fructe"
  },
  {
    id: 8,
    name: "Ulei de Măsline Extra Virgin",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop",
    rating: 4.7,
    manufacturer: "Oleum",
    stock: 20,
    description: "Ulei premium de măsline extra virgin din Italia",
    category: "Uleiuri"
  }
]
