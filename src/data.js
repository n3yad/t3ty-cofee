// Swap these URLs for your own photography. Each slot falls back to a tonal block if an image fails.
const u = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80&w=1600`

export const images = {
  hero: u('photo-1495474472287-4d71bcdd2085'),
  about: u('photo-1442512595331-e89e73853f31'),
  wide: u('photo-1447933601403-0c6688de566e'),
  a: u('photo-1509042239860-f550ce710b93'),
  b: u('photo-1511920170033-f8396924c348'),
}

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Journal', href: '#gallery' },
  { label: 'Visit', href: '#visit' },
]

export const categories = ['All', 'Filter', 'Espresso', 'Bakery']

export const menu = [
  { no: '01', name: 'Kirinyaga AA', cat: 'Filter', notes: 'Blackcurrant, rhubarb, black tea. Washed, Kenya.', price: 780 },
  { no: '02', name: 'Gesha Village, Natural', cat: 'Filter', notes: 'Jasmine, peach, raw honey. Bench Maji, Ethiopia.', price: 1400 },
  { no: '03', name: 'Hario V60 Flight', cat: 'Filter', notes: 'Three origins, three small cups, poured in sequence.', price: 1600 },
  { no: '04', name: 'Flat White', cat: 'Espresso', notes: 'Double ristretto, Hokkaido whole milk, 150 ml.', price: 620 },
  { no: '05', name: 'Espresso Tonic', cat: 'Espresso', notes: 'Yuzu peel, house tonic, one long pull over ice.', price: 700 },
  { no: '06', name: 'Hojicha Latte', cat: 'Espresso', notes: 'Roasted Uji tea, oat milk, no sugar added.', price: 650 },
  { no: '07', name: 'Kuro-goma Canelé', cat: 'Bakery', notes: 'Black sesame, rum, baked each morning at 7:00.', price: 480 },
  { no: '08', name: 'Brown Butter Shokupan', cat: 'Bakery', notes: 'Thick-cut milk bread, cultured butter, sea salt.', price: 560 },
]

export const hours = [
  { day: 'Mon', time: 'Closed' },
  { day: 'Tue', time: '08:00 – 18:00' },
  { day: 'Wed', time: '08:00 – 18:00' },
  { day: 'Thu', time: '08:00 – 18:00' },
  { day: 'Fri', time: '08:00 – 20:00' },
  { day: 'Sat', time: '09:00 – 20:00' },
  { day: 'Sun', time: '09:00 – 17:00' },
]

export const address = '2-14-8 Kitazawa, Setagaya-ku, Tokyo 155-0031'

export const socials = [
  { label: 'Instagram', href: 'https://instagram.com/' },
  { label: 'Are.na', href: 'https://www.are.na/' },
  { label: 'Google Maps', href: 'https://maps.google.com/?q=Shimokitazawa+Station+Tokyo' },
]
