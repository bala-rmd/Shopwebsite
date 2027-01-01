export const SHADE_FAMILIES = [
  'All',
  'Greens',
  'Warm & Clay',
  'Blues',
  'Creams & Yellows',
  'Plums & Roses',
  'Neutrals',
];

export const deckShades = [
  // Featured Signature 7 (shown by default in quick strip)
  { id: 'sage-courtyard', name: 'Sage Courtyard', code: 'RP-204', hex: '#5b7c6f', family: 'Greens', room: 'Living Room', brand: 'Asian Paints · Royale Matte', featured: true },
  { id: 'warm-terracotta', name: 'Warm Terracotta', code: 'RP-318', hex: '#b85d43', family: 'Warm & Clay', room: 'Accent Wall', brand: 'Asian Paints · Apex Warm', featured: true },
  { id: 'indigo-monsoon', name: 'Indigo Monsoon', code: 'RP-412', hex: '#2f486d', family: 'Blues', room: 'Bedroom', brand: 'Nerolac · Beauty Smooth', featured: true },
  { id: 'turmeric-cream', name: 'Turmeric Cream', code: 'RP-109', hex: '#e6c68a', family: 'Creams & Yellows', room: 'Dining Hall', brand: 'Asian Paints · Tractor Shyne', featured: true },
  { id: 'rose-clay', name: 'Rose Clay', code: 'RP-275', hex: '#c98c84', family: 'Plums & Roses', room: 'Study', brand: 'Asian Paints · All Protek', featured: true },
  { id: 'limestone-mist', name: 'Limestone Mist', code: 'RP-052', hex: '#d8d5cc', family: 'Neutrals', room: 'Exterior', brand: 'Nerolac · Suraksha Plus', featured: true },
  { id: 'espresso-slate', name: 'Espresso Slate', code: 'RP-890', hex: '#2c2b29', family: 'Neutrals', room: 'Facade Trim', brand: 'Asian Paints · Ultima', featured: true },

  // Greens
  { id: 'eucalyptus-calm', name: 'Eucalyptus Calm', code: 'RP-211', hex: '#88a898', family: 'Greens', room: 'Bedroom', brand: 'Asian Paints · Tractor Shyne' },
  { id: 'forest-canopy', name: 'Forest Canopy', code: 'RP-229', hex: '#2c4c3e', family: 'Greens', room: 'Library', brand: 'Asian Paints · Royale Matte' },
  { id: 'olive-grove', name: 'Olive Grove', code: 'RP-238', hex: '#6c7349', family: 'Greens', room: 'Dining Hall', brand: 'Nerolac · Beauty Smooth' },

  // Warm & Clay
  { id: 'burnt-sienna', name: 'Burnt Sienna', code: 'RP-324', hex: '#8f3f2b', family: 'Warm & Clay', room: 'Exterior Gate', brand: 'Asian Paints · Apex Ultima' },
  { id: 'apricot-blush', name: 'Apricot Blush', code: 'RP-307', hex: '#e3a17c', family: 'Warm & Clay', room: 'Guest Room', brand: 'Nerolac · Little Master' },
  { id: 'coral-veranda', name: 'Coral Veranda', code: 'RP-335', hex: '#d96b52', family: 'Warm & Clay', room: 'Balcony', brand: 'Asian Paints · Ace Emulsion' },

  // Blues
  { id: 'coastal-slate', name: 'Coastal Slate', code: 'RP-405', hex: '#435b70', family: 'Blues', room: 'Living Room', brand: 'Nerolac · Beauty Smooth' },
  { id: 'peacock-teal', name: 'Peacock Teal', code: 'RP-428', hex: '#1e6e78', family: 'Blues', room: 'Accent Wall', brand: 'Asian Paints · Royale Shyne' },
  { id: 'sky-linen', name: 'Sky Linen', code: 'RP-402', hex: '#9cb7cf', family: 'Blues', room: 'Kids Room', brand: 'Asian Paints · Tractor Emulsion' },

  // Creams & Yellows
  { id: 'warm-sandstone', name: 'Warm Sandstone', code: 'RP-114', hex: '#d9b98c', family: 'Creams & Yellows', room: 'Exterior Wall', brand: 'Asian Paints · Ace Sparc' },
  { id: 'marigold-glow', name: 'Marigold Glow', code: 'RP-142', hex: '#d99b26', family: 'Creams & Yellows', room: 'Feature Wall', brand: 'Asian Paints · Apex Emulsion' },
  { id: 'butter-ivory', name: 'Butter Ivory', code: 'RP-101', hex: '#f2e8cf', family: 'Creams & Yellows', room: 'Ceiling & Hall', brand: 'Asian Paints · Tractor Sparc' },

  // Plums & Roses
  { id: 'deep-plum', name: 'Deep Plum', code: 'RP-518', hex: '#5a3d52', family: 'Plums & Roses', room: 'Master Suite', brand: 'Nerolac · Excel Mica' },
  { id: 'mauve-velvet', name: 'Mauve Velvet', code: 'RP-506', hex: '#9e7688', family: 'Plums & Roses', room: 'Lounge', brand: 'Asian Paints · All Protek' },
  { id: 'blush-lotus', name: 'Blush Lotus', code: 'RP-501', hex: '#e6c5c2', family: 'Plums & Roses', room: 'Bedroom', brand: 'Asian Paints · Royale Matte' },

  // Neutrals
  { id: 'warm-greige', name: 'Warm Greige', code: 'RP-068', hex: '#b3aba0', family: 'Neutrals', room: 'Full Home', brand: 'Asian Paints · Royale Emulsion' },
  { id: 'storm-charcoal', name: 'Storm Charcoal', code: 'RP-842', hex: '#464a4f', family: 'Neutrals', room: 'Exterior Trim', brand: 'Nerolac · Suraksha Plus' },
];

export const SHOP_INFO = {
  name: 'Raja Paints',
  phoneDisplay: '+91 86672 27324',
  phoneHref: 'tel:+918667227324',
  whatsappNumber: '918667227324',
  email: 'rajapaints@gmail.com',
  address: 'Madurai - Rameswaram Hwy, Kadampa Nagar, Pattinamkathan, Tamil Nadu 623503',
  hoursWeekday: 'Mon - Sat: 9:00 AM - 8:00 PM',
  hoursSunday: 'Sunday: 9:00 AM - 12:00 PM',
  mapUrl: 'https://maps.app.goo.gl/oJk5woYFBdSxVquE6',
};

export function getWhatsAppUrl(message) {
  return `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/* ---------- Color Math Utilities ---------- */

export function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHex(r, g, b) {
  const toHex = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function isColorDark(hex) {
  const { r, g, b } = hexToRgb(hex);
  const toLinear = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const luminance = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  return luminance < 0.34;
}

export function hsvToHex(h, s, v) {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let r1 = 0, g1 = 0, b1 = 0;

  if (h >= 0 && h < 60) [r1, g1, b1] = [c, x, 0];
  else if (h < 120) [r1, g1, b1] = [x, c, 0];
  else if (h < 180) [r1, g1, b1] = [0, c, x];
  else if (h < 240) [r1, g1, b1] = [0, x, c];
  else if (h < 300) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];

  return rgbToHex((r1 + m) * 255, (g1 + m) * 255, (b1 + m) * 255);
}

export function hexToHsv(hex) {
  const { r, g, b } = hexToRgb(hex);
  const r1 = r / 255, g1 = g / 255, b1 = b / 255;
  const max = Math.max(r1, g1, b1);
  const min = Math.min(r1, g1, b1);
  const delta = max - min;

  let h = 0;
  if (delta !== 0) {
    if (max === r1) h = 60 * (((g1 - b1) / delta) % 6);
    else if (max === g1) h = 60 * ((b1 - r1) / delta + 2);
    else h = 60 * ((r1 - g1) / delta + 4);
  }
  if (h < 0) h += 360;

  const s = max === 0 ? 0 : delta / max;
  const v = max;
  return { h, s, v };
}

export function findClosestShade(hex, shades = deckShades) {
  const target = hexToRgb(hex);
  let best = shades[0];
  let bestDist = Infinity;

  for (const shade of shades) {
    const rgb = hexToRgb(shade.hex);
    const dist =
      (target.r - rgb.r) ** 2 +
      (target.g - rgb.g) ** 2 +
      (target.b - rgb.b) ** 2;
    if (dist < bestDist) {
      bestDist = dist;
      best = shade;
    }
  }
  return best;
}

export function createCustomShade(hex) {
  const normalized = hex.toLowerCase();
  const closest = findClosestShade(normalized);
  return {
    id: `custom-${normalized.slice(1)}`,
    name: `Custom Mix`,
    code: 'MIX',
    hex: normalized,
    dark: isColorDark(normalized),
    family: 'Custom',
    room: `Near ${closest.name}`,
    brand: 'Computerized Tinting · Asian Paints / Nerolac',
    isCustom: true,
    closest,
  };
}
