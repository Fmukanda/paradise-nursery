/**
 * plantsData.js
 * Static catalogue of houseplants for Paradise Nursery.
 * Each plant object contains:
 *   id       – unique string identifier
 *   name     – display name
 *   category – one of "Air Purifiers" | "Tropical Beauties" | "Desert Dwellers"
 *   price    – numeric price in USD
 *   image    – URL to a free-to-use Unsplash photo
 *   description – short tagline shown on the product card
 */

export const plants = [
  // ── Air Purifiers ────────────────────────────────────────────────────────
  {
    id: 'snake-plant',
    name: 'Snake Plant',
    category: 'Air Purifiers',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=400&q=80',
    description: 'Nearly indestructible, filters toxins around the clock.',
  },
  {
    id: 'peace-lily',
    name: 'Peace Lily',
    category: 'Air Purifiers',
    price: 22.99,
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e7355?w=400&q=80',
    description: 'Elegant white blooms, thrives in low light.',
  },
  {
    id: 'spider-plant',
    name: 'Spider Plant',
    category: 'Air Purifiers',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1600411833196-7c1f6b1a8b90?w=400&q=80',
    description: 'Fast-growing cascader, safe for pets.',
  },
  {
    id: 'boston-fern',
    name: 'Boston Fern',
    category: 'Air Purifiers',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=400&q=80',
    description: 'Lush fronds that humidify and purify naturally.',
  },
  {
    id: 'golden-pothos',
    name: 'Golden Pothos',
    category: 'Air Purifiers',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=400&q=80',
    description: 'Trailing beauty, one of the best air-cleaners.',
  },
  {
    id: 'rubber-plant',
    name: 'Rubber Plant',
    category: 'Air Purifiers',
    price: 27.99,
    image: 'https://images.unsplash.com/photo-1604762525953-f7f0e5f93d51?w=400&q=80',
    description: 'Bold, glossy leaves with statement-making presence.',
  },

  // ── Tropical Beauties ────────────────────────────────────────────────────
  {
    id: 'monstera',
    name: 'Monstera Deliciosa',
    category: 'Tropical Beauties',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&q=80',
    description: 'Iconic split leaves, the king of indoor tropicals.',
  },
  {
    id: 'bird-of-paradise',
    name: 'Bird of Paradise',
    category: 'Tropical Beauties',
    price: 54.99,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    description: 'Dramatic paddle leaves, sculptural floor plant.',
  },
  {
    id: 'calathea',
    name: 'Calathea Orbifolia',
    category: 'Tropical Beauties',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=400&q=80',
    description: 'Stunning striped leaves that move with the sun.',
  },
  {
    id: 'philodendron',
    name: 'Heartleaf Philodendron',
    category: 'Tropical Beauties',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=400&q=80',
    description: 'Velvety heart-shaped leaves, endlessly charming.',
  },
  {
    id: 'anthurium',
    name: 'Anthurium',
    category: 'Tropical Beauties',
    price: 31.99,
    image: 'https://images.unsplash.com/photo-1589393922695-ef4c2f236b69?w=400&q=80',
    description: 'Waxy crimson spathes bloom all year long.',
  },
  {
    id: 'alocasia',
    name: 'Alocasia Polly',
    category: 'Tropical Beauties',
    price: 36.99,
    image: 'https://images.unsplash.com/photo-1620127807580-990c3eceClub?w=400&q=80',
    description: 'Arrow-shaped leaves with bold white veining.',
  },

  // ── Desert Dwellers ──────────────────────────────────────────────────────
  {
    id: 'aloe-vera',
    name: 'Aloe Vera',
    category: 'Desert Dwellers',
    price: 13.99,
    image: 'https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?w=400&q=80',
    description: 'Nature\'s first-aid kit in a sculptural succulent.',
  },
  {
    id: 'echeveria',
    name: 'Echeveria',
    category: 'Desert Dwellers',
    price: 9.99,
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&q=80',
    description: 'Rosette gem in dusty pastels, nearly foolproof.',
  },
  {
    id: 'cactus-golden',
    name: 'Golden Barrel Cactus',
    category: 'Desert Dwellers',
    price: 17.99,
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&q=80',
    description: 'Chunky, sun-loving globe with golden spines.',
  },
  {
    id: 'haworthia',
    name: 'Haworthia',
    category: 'Desert Dwellers',
    price: 11.99,
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400&q=80',
    description: 'Compact zebra-striped succulent for any shelf.',
  },
  {
    id: 'jade-plant',
    name: 'Jade Plant',
    category: 'Desert Dwellers',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=400&q=80',
    description: 'Bonsai-like succulent said to bring good luck.',
  },
  {
    id: 'sedum',
    name: 'Sedum Autumn Joy',
    category: 'Desert Dwellers',
    price: 10.99,
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&q=80',
    description: 'Hardy succulent with spectacular seasonal colour.',
  },
]

export const categories = [...new Set(plants.map((p) => p.category))]
