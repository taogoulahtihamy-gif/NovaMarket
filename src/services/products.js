const API_URL = import.meta.env.VITE_API_URL || 'https://fakestoreapi.com';

const frenchCatalog = {
  'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops': ['Sac à dos Fjällraven Foldsack', 'Un sac à dos pratique et résistant avec un compartiment rembourré pour ordinateur portable jusqu’à 15 pouces. Idéal pour le quotidien et les déplacements.'],
  'Mens Casual Premium Slim Fit T-Shirts ': ['T-shirt homme premium coupe ajustée', 'Un t-shirt confortable à manches courtes, conçu dans une matière douce avec une coupe moderne et ajustée.'],
  'Mens Cotton Jacket': ['Veste homme en coton', 'Une veste polyvalente pour le printemps, l’automne et l’hiver. Adaptée au travail, aux voyages, aux randonnées et aux activités en plein air.'],
  'Mens Casual Slim Fit': ['Chemise homme coupe ajustée', 'Une pièce légère à la coupe près du corps, facile à porter au quotidien comme lors de sorties plus habillées.'],
  "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet": ['Bracelet femme dragon or et argent', 'Un bracelet raffiné inspiré du dragon Naga, associant des finitions dorées et argentées pour une allure élégante.'],
  'Solid Gold Petite Micropave ': ['Bague fine en or sertie', 'Une bague délicate au style intemporel, ornée de pierres fines pour apporter une touche d’éclat.'],
  'White Gold Plated Princess': ['Bague princesse plaquée or blanc', 'Une bague élégante en plaqué or blanc, pensée pour accompagner les occasions spéciales.'],
  'Pierced Owl Rose Gold Plated Stainless Steel Double': ['Boucles d’oreilles hibou en or rose', 'Des boucles d’oreilles originales en acier inoxydable plaqué or rose, légères et faciles à porter.'],
  'WD 2TB Elements Portable External Hard Drive - USB 3.0 ': ['Disque dur externe portable WD 2 To', 'Un disque dur USB 3.0 compact offrant 2 To de stockage pour sauvegarder et transporter facilement vos fichiers.'],
  'SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s': ['SSD interne SanDisk 1 To', 'Un SSD SATA rapide et fiable qui améliore le démarrage, les transferts et la réactivité générale de votre ordinateur.'],
  'Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost SATA III 2.5': ['SSD Silicon Power 256 Go', 'Un SSD compact avec mémoire 3D NAND et cache performant pour accélérer votre ordinateur au quotidien.'],
  'WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive': ['Disque dur gaming WD 4 To pour PlayStation', 'Un disque externe portable de 4 To conçu pour augmenter facilement l’espace de stockage de votre console.'],
  'Acer SB220Q bi 21.5 inches Full HD (1920 x 1080) IPS Ultra-Thin': ['Écran Acer 21,5 pouces Full HD', 'Un écran IPS Full HD ultrafin offrant une image nette, de belles couleurs et un design discret.'],
  'Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor (LC49HG90DMNXZA) – Super Ultrawide Screen QLED ': ['Écran gaming Samsung incurvé 49 pouces', 'Un écran QLED ultra-large et incurvé avec un taux de rafraîchissement de 144 Hz pour une expérience immersive.'],
  "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats": ['Veste d’hiver femme 3-en-1', 'Une veste chaude et modulable conçue pour l’hiver, les sports de neige et les activités extérieures.'],
  "Lock and Love Women's Removable Hooded Faux Leather Moto Biker Jacket": ['Blouson motard femme en similicuir', 'Un blouson moderne en similicuir avec capuche amovible, idéal pour composer une tenue urbaine.'],
  'Rain Jacket Women Windbreaker Striped Climbing Raincoats': ['Imperméable femme coupe-vent', 'Une veste imperméable légère et respirante, adaptée aux promenades, aux voyages et aux activités en extérieur.'],
  "MBJ Women's Solid Short Sleeve Boat Neck V ": ['Haut femme à manches courtes', 'Un haut uni, doux et confortable avec une coupe décontractée facile à assortir.'],
  "Opna Women's Short Sleeve Moisture": ['T-shirt de sport femme respirant', 'Un t-shirt léger qui évacue l’humidité pour rester à l’aise pendant le sport et les activités quotidiennes.'],
  'DANVOUY Womens T Shirt Casual Cotton Short': ['T-shirt femme décontracté en coton', 'Un t-shirt en coton confortable à la coupe casual, parfait pour une tenue simple et moderne.'],
};

const translateProduct = (product) => {
  const translation = frenchCatalog[product.title];
  return translation ? { ...product, title: translation[0], description: translation[1] } : product;
};

export const fallbackProducts = [
  { id: 1, title: 'Sac à dos urbain Fjäll', price: 79.9, description: 'Un sac robuste et minimaliste, pensé pour accompagner les journées actives et les escapades du week-end.', category: 'accessoires', image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg', rating: { rate: 4.6, count: 128 } },
  { id: 2, title: 'T-shirt coton premium', price: 29.9, description: 'Coton doux, coupe intemporelle et finitions soignées pour un essentiel du quotidien.', category: 'mode homme', image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879_.jpg', rating: { rate: 4.2, count: 84 } },
  { id: 3, title: 'Veste légère Horizon', price: 109.9, description: 'Une veste polyvalente au design épuré, idéale à la mi-saison.', category: 'mode homme', image: 'https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg', rating: { rate: 4.7, count: 63 } },
  { id: 4, title: 'Bracelet argent Luna', price: 42.5, description: 'Un bracelet délicat en argent, facile à associer à toutes vos tenues.', category: 'bijoux', image: 'https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg', rating: { rate: 4.5, count: 96 } },
  { id: 5, title: 'SSD portable 2 To', price: 149.9, description: 'Stockage rapide et compact avec connectivité USB-C pour travailler partout.', category: 'électronique', image: 'https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg', rating: { rate: 4.8, count: 214 } },
  { id: 6, title: 'Écran UltraWide 29 pouces', price: 289, description: 'Une surface de travail panoramique et des couleurs précises pour gagner en confort.', category: 'électronique', image: 'https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_.jpg', rating: { rate: 4.4, count: 71 } },
  { id: 7, title: 'Blouse satinée Alba', price: 59.9, description: 'Une blouse fluide à la silhouette élégante pour une allure contemporaine.', category: 'mode femme', image: 'https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_.jpg', rating: { rate: 4.3, count: 52 } },
  { id: 8, title: 'Manteau polaire Cloud', price: 94.9, description: 'Chaleur légère et toucher doux dans une coupe moderne et confortable.', category: 'mode femme', image: 'https://fakestoreapi.com/img/51eg55uWmdL._AC_UX679_.jpg', rating: { rate: 4.6, count: 39 } },
];

const africanProducts = [
  { id: 101, title: 'Ensemble contemporain Niani', price: 119.9, description: 'Une silhouette moderne aux lignes épurées, rehaussée de détails textiles graphiques inspirés des savoir-faire ouest-africains.', category: 'inspirations africaines', image: '/campaigns/afrique-mode.png', rating: { rate: 4.9, count: 64 } },
  { id: 102, title: 'Chemise indigo Ségou', price: 74.9, description: 'Une chemise structurée en indigo profond, pensée pour une allure élégante et facile à porter.', category: 'mode homme', image: '/campaigns/afrique-mode.png', rating: { rate: 4.8, count: 47 } },
  { id: 103, title: 'Sac tissé Kora', price: 89.9, description: 'Un sac en cuir cognac et textile tissé, entre artisanat contemporain et fonctionnalité urbaine.', category: 'accessoires', image: '/campaigns/afrique-accessoires.png', rating: { rate: 4.9, count: 82 } },
  { id: 104, title: 'Boucles sculpturales Aïda', price: 39.9, description: 'Des boucles en laiton brossé au dessin graphique, créées pour illuminer les silhouettes du quotidien.', category: 'bijoux', image: '/campaigns/afrique-accessoires.png', rating: { rate: 4.7, count: 58 } },
];

export async function getProducts() {
  try {
    const response = await fetch(`${API_URL}/products`);
    if (!response.ok) throw new Error(`Products API (${response.status})`);
    return [...africanProducts, ...(await response.json()).map(translateProduct)];
  } catch {
    return [...africanProducts, ...fallbackProducts];
  }
}

export async function authenticate(username, password) {
  const response = await fetch(`${API_URL}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) });
  if (!response.ok) throw new Error(`Authentication API (${response.status})`);
  return response.json();
}
