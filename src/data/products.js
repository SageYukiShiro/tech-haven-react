// Repeating UI data lives here as arrays of objects.
// Components render these with .map() and use each object's `id` as the React key.
import { Smartphone, Laptop, Monitor, Gamepad2, Joystick } from 'lucide-react'

export const categories = [
  { id: 'mobile', label: 'Mobile devices', navLabel: 'Mobile device', icon: Smartphone, banner: 'cat-mobile.png' },
  { id: 'laptop', label: 'Laptop', navLabel: 'Laptop', icon: Laptop, banner: 'cat-laptop.png' },
  { id: 'computer', label: 'Computer', navLabel: 'Computer', icon: Monitor, banner: 'cat-computer.png' },
  { id: 'console', label: 'Console', navLabel: 'Console', icon: Gamepad2, banner: 'cat-console.png' },
  { id: 'games', label: 'Games', navLabel: 'Games', icon: Joystick, banner: 'cat-games.png' },
]

export const products = [
  // ---- Mobile devices
  { id: 'mobile-1', category: 'mobile', price: 86495, image: 'p-mobile-1.png', name: 'Apple iPhone 17 Pro Max 256GB (Deep Blue, Cosmic Orange, Silver)' },
  { id: 'mobile-2', category: 'mobile', price: 49995, image: 'p-mobile-2.png', name: 'Asus ROG Phone 9 FE' },
  { id: 'mobile-3', category: 'mobile', price: 62399, image: 'p-mobile-3.png', name: 'Apple iPhone 15 Pro Max A3106' },
  { id: 'mobile-4', category: 'mobile', price: 64195, image: 'p-mobile-4.png', name: 'Samsung Galaxy Tab S8 Ultra 5G 12+256GB 14.6-Inch - Graphite' },
  { id: 'mobile-5', category: 'mobile', price: 52995, image: 'p-mobile-5.png', name: 'Apple 13-inch iPad Air M3 Wi-Fi 256GB (Blue, Space Grey)' },
  // ---- Laptops
  { id: 'laptop-1', category: 'laptop', price: 26495, image: 'p-laptop-1.png', name: 'Asus Vivobook Go 14 E1404FA-NK611WSM' },
  { id: 'laptop-2', category: 'laptop', price: 27995, image: 'p-laptop-2.png', name: 'MSI Modern 15 B7M-430PH' },
  { id: 'laptop-3', category: 'laptop', price: 99399, image: 'p-laptop-3.png', name: 'MacBook Pro 16-inch M2' },
  { id: 'laptop-4', category: 'laptop', price: 104195, image: 'p-laptop-4.png', name: 'HP Omen 16-ap0054AX Gaming Laptop' },
  { id: 'laptop-5', category: 'laptop', price: 52995, image: 'p-laptop-5.png', name: 'HP Victus 15-FB3133AX Gaming Laptop' },
  // ---- Computers
  { id: 'computer-1', category: 'computer', price: 36495, image: 'p-computer-1.png', name: 'Apple Mac Mini M4 Chip' },
  { id: 'computer-2', category: 'computer', price: 37995, image: 'p-computer-2.png', name: 'Minisforum Elite Mini UM890 Pro AMD Ryzen 9 8945HS' },
  { id: 'computer-3', category: 'computer', price: 99399, image: 'p-computer-3.png', name: 'Optima D300 | AMD Ryzen 7 7800X3D | 32GB RAM | 1TB SSD | RTX 5070 | Windows 11' },
  { id: 'computer-4', category: 'computer', price: 37195, image: 'p-computer-4.png', name: 'Alpha Ruby | AMD Ryzen 5 5500GT | 16GB RAM | 512GB | RTX 3050 | Windows 11 Pro' },
  { id: 'computer-5', category: 'computer', price: 52995, image: 'p-computer-5.png', name: 'Sigma DK351 | AMD Ryzen 5 7500F | 1TB | RTX 5060 | Windows 11 Pro' },
  // ---- Consoles
  { id: 'console-1', category: 'console', price: 29495, image: 'p-console-1.png', name: 'Nintendo Switch 2 Console Mario Kart World Bundle' },
  { id: 'console-2', category: 'console', price: 29995, image: 'p-console-2.png', name: 'PS5 Slim Console Disc Version With Official Playstation Warranty' },
  { id: 'console-3', category: 'console', price: 62399, image: 'p-console-3.png', name: 'GPD Win Mini 2025' },
  { id: 'console-4', category: 'console', price: 24195, image: 'p-console-4.png', name: 'Xbox Series X Console 1TB SSD' },
  { id: 'console-5', category: 'console', price: 52995, image: 'p-console-5.png', name: 'Asus ROG Ally X' },
  // ---- Games
  { id: 'games-1', category: 'games', price: 2495, image: 'p-games-1.png', name: 'PS5 Clair Obscur Expedition 33' },
  { id: 'games-2', category: 'games', price: 1995, image: 'p-games-2.png', name: 'Nintendo Switch Persona 5 The Royal' },
  { id: 'games-3', category: 'games', price: 2399, image: 'p-games-3.png', name: 'Nintendo Switch 2 Persona 3 Reload' },
  { id: 'games-4', category: 'games', price: 4195, image: 'p-games-4.png', name: 'Tekken 8 Ultimate Edition Digital Code' },
  { id: 'games-5', category: 'games', price: 2995, image: 'p-games-5.png', name: 'XBOXSX Monster Hunter Wilds' },
]

export const footerLinks = [
  { id: 'about', label: 'About us' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'returns', label: 'Returns & Warranty' },
  { id: 'support', label: 'Customer Support' },
  { id: 'feedback', label: 'Feedback' },
]

export const socials = [
  { id: 'x', label: 'X', name: 'Tech Haven on X' },
  { id: 'ig', label: 'IG', name: 'Tech Haven on Instagram' },
  { id: 'yt', label: 'YT', name: 'Tech Haven on YouTube' },
]
