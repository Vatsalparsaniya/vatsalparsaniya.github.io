// Run this once to generate SVG images for all bikes
// Usage: node generate-images.js

const fs = require('fs');
const path = require('path');

const bikes = [
  { name: "TVS Apache RTX 300 Base", brand: "TVS", cc: 299, power: 35.5, weight: 180 },
  { name: "BMW F 450 GS Base", brand: "BMW Motorrad", cc: 420, power: 48, weight: 178 },
  { name: "KTM 390 Adventure X", brand: "KTM", cc: 349, power: 41.6, weight: 177 },
  { name: "Royal Enfield Himalayan 450 (Kaza)", brand: "Royal Enfield", cc: 452, power: 40, weight: 196 },
  { name: "KTM 250 Adventure", brand: "KTM", cc: 249, power: 31, weight: 175 },
  { name: "Hero Xpulse 210 Top", brand: "Hero MotoCorp", cc: 210, power: 24.7, weight: 170 },
  { name: "TVS Apache RTX 300 Built to Order", brand: "TVS", cc: 299, power: 35.5, weight: 180 },
  { name: "BMW F 450 GS Trophy", brand: "BMW Motorrad", cc: 420, power: 48, weight: 178 },
  { name: "KTM 390 Adventure R", brand: "KTM", cc: 398, power: 44.6, weight: 182 },
  { name: "KTM 390 Enduro R", brand: "KTM", cc: 399, power: 44, weight: 151 },
  { name: "Triumph Scrambler 400 XC", brand: "Triumph", cc: 398, power: 39.5, weight: 172 },
  { name: "TVS Apache RTX 300 Top", brand: "TVS", cc: 299, power: 35.5, weight: 180 },
  { name: "Suzuki V-Strom 800DE", brand: "Suzuki", cc: 776, power: 83, weight: 230 },
  { name: "Triumph Tiger 900 Rally Pro", brand: "Triumph", cc: 888, power: 106.5, weight: 196 },
  { name: "KTM 890 Adventure R", brand: "KTM", cc: 889, power: 105, weight: 200 },
  { name: "Triumph Tiger 900 GT", brand: "Triumph", cc: 888, power: 106.5, weight: 194 },
  { name: "BMW F 850 GS", brand: "BMW Motorrad", cc: 853, power: 90, weight: 229 },
  { name: "KTM 390 Adventure", brand: "KTM", cc: 349, power: 41.6, weight: 177 },
  { name: "Bajaj Dominar 400", brand: "Bajaj", cc: 373, power: 40, weight: 187 },
  { name: "Yezdi Adventure (Single HL)", brand: "Yezdi", cc: 334, power: 29.6, weight: 182 },
  { name: "Hero Xpulse 210 Base", brand: "Hero MotoCorp", cc: 210, power: 24.7, weight: 161 },
  { name: "BMW F 450 GS Exclusive", brand: "BMW Motorrad", cc: 420, power: 48, weight: 178 },
  { name: "Triumph Tiger Sport 660", brand: "Triumph", cc: 660, power: 80, weight: 206 },
  { name: "Suzuki V-Strom SX 250", brand: "Suzuki", cc: 249, power: 26.1, weight: 167 },
  { name: "Honda NX500", brand: "Honda", cc: 471, power: 46.9, weight: 194 },
  { name: "Triumph Scrambler 400 X", brand: "Triumph", cc: 398, power: 39.5, weight: 170 },
  { name: "Kawasaki Versys-X 300", brand: "Kawasaki", cc: 296, power: 38, weight: 175 },
  { name: "Yezdi Adventure (Dual HL)", brand: "Yezdi", cc: 334, power: 29.6, weight: 184 },
  { name: "Husqvarna Svartpilen 401", brand: "Husqvarna", cc: 399, power: 45, weight: 163 },
  { name: "Royal Enfield Himalayan 450 (Kamet)", brand: "Royal Enfield", cc: 452, power: 40, weight: 196 },
  { name: "Royal Enfield Himalayan 450 (Summit)", brand: "Royal Enfield", cc: 452, power: 40, weight: 195 },
  { name: "Kawasaki Versys 650", brand: "Kawasaki", cc: 649, power: 65.7, weight: 219 },
  { name: "Kawasaki KLX 230", brand: "Kawasaki", cc: 233, power: 18.1, weight: 134 },
  { name: "BMW G 310 GS", brand: "BMW Motorrad", cc: 313, power: 34, weight: 175 },
  { name: "Benelli TRK 502", brand: "Benelli", cc: 500, power: 46.8, weight: 235 },
  { name: "Benelli TRK 502X", brand: "Benelli", cc: 500, power: 46.8, weight: 235 },
  { name: "BMW F 850 GS Adventure", brand: "BMW Motorrad", cc: 853, power: 90, weight: 244 },
  { name: "Aprilia Tuareg 660", brand: "Aprilia", cc: 659, power: 79, weight: 187 },
  { name: "Kawasaki KLX 230R S", brand: "Kawasaki", cc: 233, power: 20, weight: 115 },
  { name: "Kawasaki KLE 500 (Upcoming)", brand: "Kawasaki", cc: 451, power: 47, weight: 180 },
  { name: "Royal Enfield Himalayan 650 (Upcoming)", brand: "Royal Enfield", cc: 648, power: 0, weight: 0 },
];

const brandColors = {
  'TVS': ['#1a237e', '#5c6bc0'],
  'BMW Motorrad': ['#0066b1', '#42a5f5'],
  'KTM': ['#ff6600', '#ff9800'],
  'Royal Enfield': ['#5d4037', '#8d6e63'],
  'Hero MotoCorp': ['#b71c1c', '#e53935'],
  'Triumph': ['#212121', '#616161'],
  'Suzuki': ['#1565c0', '#42a5f5'],
  'Bajaj': ['#1a237e', '#3f51b5'],
  'Yezdi': ['#4a148c', '#7b1fa2'],
  'Husqvarna': ['#37474f', '#78909c'],
  'Kawasaki': ['#1b5e20', '#4caf50'],
  'Honda': ['#b71c1c', '#f44336'],
  'Benelli': ['#1b5e20', '#388e3c'],
  'Aprilia': ['#b71c1c', '#d32f2f']
};

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function generateSVG(bike) {
  const [c1, c2] = brandColors[bike.brand] || ['#333333', '#666666'];
  const specs = bike.power > 0 ? `${bike.cc}cc | ${bike.power}bhp | ${bike.weight}kg` : `${bike.cc}cc | Specs TBA`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${c1}"/>
      <stop offset="100%" style="stop-color:${c2}"/>
    </linearGradient>
  </defs>
  <rect width="600" height="400" fill="url(#bg)"/>
  <g transform="translate(150,100) scale(0.7)" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <!-- Wheels -->
    <circle cx="80" cy="260" r="50"/>
    <circle cx="80" cy="260" r="35"/>
    <circle cx="420" cy="260" r="50"/>
    <circle cx="420" cy="260" r="35"/>
    <!-- Frame -->
    <path d="M130 260 L170 180 L250 140 L330 130 L380 150 L410 200 L420 230"/>
    <!-- Tank and Seat -->
    <path d="M200 145 L250 130 L320 125 L340 135 L320 155 L240 155 Z" fill="rgba(255,255,255,0.08)"/>
    <!-- Forks -->
    <path d="M130 260 L155 180 L170 180"/>
    <path d="M380 150 L395 175 L410 200"/>
    <!-- Windscreen -->
    <path d="M245 140 L240 100 L275 85 L285 100 L280 130"/>
    <!-- Headlamp -->
    <circle cx="260" cy="108" r="12" fill="rgba(255,255,255,0.1)"/>
    <!-- Engine -->
    <rect x="220" y="170" width="90" height="60" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)"/>
    <!-- Exhaust -->
    <path d="M310 230 L350 240 L400 250 L430 255" stroke="rgba(255,255,255,0.1)" stroke-width="6"/>
    <!-- Spokes hint -->
    <line x1="80" y1="210" x2="80" y2="310"/>
    <line x1="30" y1="260" x2="130" y2="260"/>
    <line x1="420" y1="210" x2="420" y2="310"/>
    <line x1="370" y1="260" x2="470" y2="260"/>
  </g>
  <!-- Brand -->
  <text x="300" y="42" text-anchor="middle" fill="rgba(255,255,255,0.9)" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="bold" letter-spacing="2">${bike.brand.toUpperCase()}</text>
  <!-- Bike name -->
  <text x="300" y="360" text-anchor="middle" fill="rgba(255,255,255,0.85)" font-family="Arial,Helvetica,sans-serif" font-size="15" font-weight="bold">${bike.name}</text>
  <!-- Specs -->
  <text x="300" y="385" text-anchor="middle" fill="rgba(255,255,255,0.5)" font-family="Arial,Helvetica,sans-serif" font-size="12">${specs}</text>
</svg>`;
}

// Generate all images
const outDir = path.join(__dirname, 'images');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

bikes.forEach(bike => {
  const filename = slugify(bike.name) + '.svg';
  const filepath = path.join(outDir, filename);
  fs.writeFileSync(filepath, generateSVG(bike));
  console.log(`Generated: ${filename}`);
});

console.log(`\nDone! Generated ${bikes.length} SVG images in ./images/`);
