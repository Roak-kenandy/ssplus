export interface Prize {
  id: string
  /** Opaque URL token — does not reveal the prize */
  scanToken: string
  name: string
  shortName: string
  description: string
  category: 'electronics' | 'gaming' | 'travel' | 'entertainment' | 'computing'
  value: string
  image: string
  gradient: string
  icon: string
}

export const PRIZES: Prize[] = [
  {
    id: 'iphone-17-pro-max',
    scanToken: 'x7k2m9p4q8n1',
    name: 'iPhone 17 Pro Max',
    shortName: 'iPhone 17 Pro Max',
    description: 'The ultimate iPhone experience with titanium design, A19 Pro chip, and revolutionary camera system.',
    category: 'electronics',
    value: 'MVR 45,000',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&h=600&fit=crop&q=80',
    gradient: 'from-slate-800 via-slate-700 to-slate-900',
    icon: '📱',
  },
  {
    id: 'playstation-5',
    scanToken: 'b3f6h8j2l5w9',
    name: 'PlayStation 5 Console',
    shortName: 'PlayStation 5',
    description: 'Next-gen gaming with lightning-fast loading, haptic feedback, and stunning 4K graphics.',
    category: 'gaming',
    value: 'MVR 18,500',
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94ae?w=600&h=600&fit=crop&q=80',
    gradient: 'from-blue-900 via-indigo-800 to-blue-950',
    icon: '🎮',
  },
  {
    id: 'bali-trip',
    scanToken: 'r4t7y1u6i3o8',
    name: 'Bali Paradise Getaway',
    shortName: 'Bali Trip Package',
    description: '5 nights luxury stay in Bali with flights, resort accommodation, and island excursions included.',
    category: 'travel',
    value: 'MVR 35,000',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&h=600&fit=crop&q=80',
    gradient: 'from-emerald-600 via-teal-500 to-cyan-600',
    icon: '✈️',
  },
  {
    id: 'samsung-tv-65',
    scanToken: 'c9v2n5m8k1p4',
    name: 'Samsung 65" Neo QLED 8K TV',
    shortName: 'Samsung 65" Neo QLED',
    description: 'Crystal-clear 8K resolution with Quantum Matrix Technology for the ultimate home cinema.',
    category: 'entertainment',
    value: 'MVR 28,000',
    image: 'https://images.unsplash.com/photo-1593359673509-e959b211d676?w=600&h=600&fit=crop&q=80',
    gradient: 'from-violet-900 via-purple-800 to-indigo-900',
    icon: '📺',
  },
  {
    id: 'macbook-pro',
    scanToken: 'z6x3c8v1b4n7',
    name: 'MacBook Pro 16" M4 Max',
    shortName: 'MacBook Pro 16"',
    description: 'Powerful M4 Max chip, stunning Liquid Retina XDR display, and all-day battery life.',
    category: 'computing',
    value: 'MVR 52,000',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=600&fit=crop&q=80',
    gradient: 'from-gray-800 via-gray-700 to-gray-900',
    icon: '💻',
  },
]

export function getPrizeById(id: string): Prize | undefined {
  return PRIZES.find((p) => p.id === id)
}

export function getPrizeByScanToken(token: string): Prize | undefined {
  return PRIZES.find((p) => p.scanToken === token)
}
