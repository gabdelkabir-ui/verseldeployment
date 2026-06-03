export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  description: string;
  specs?: string[];
  rating?: number;
  reviews?: number;
  isNew?: boolean;
  isPopular?: boolean;
  isSale?: boolean;
  capacity?: string;
  power?: string;
}

export const products: Product[] = [
  // Stations électriques portables
  {
    id: "delta-3-classic",
    name: "EcoFlow DELTA 3 Classic",
    category: "stations",
    price: 699,
    originalPrice: 899,
    image: "/images/hero-station.jpg",
    badge: "Nouveau",
    description: "Station électrique portable 1 kWh au meilleur rapport qualité-prix",
    specs: ["1 024 Wh", "1 800 W de sortie", "Crête 3 600 W", "LFP 4 000 cycles"],
    rating: 4.8,
    reviews: 1247,
    isNew: true,
    capacity: "1 024 Wh",
    power: "1 800 W"
  },
  {
    id: "delta-3-max",
    name: "EcoFlow DELTA 3 Max",
    category: "stations",
    price: 1199,
    originalPrice: 1499,
    image: "/images/hero-station.jpg",
    badge: "Nouveau",
    description: "Capacité de 2 kWh | Sortie max. de 3 000 W",
    specs: ["2 048 Wh", "3 000 W de sortie", "LFP 6 000 cycles", "Charge solaire 1 000 W"],
    rating: 4.9,
    reviews: 834,
    isNew: true,
    capacity: "2 048 Wh",
    power: "3 000 W"
  },
  {
    id: "delta-pro-ultra",
    name: "EcoFlow DELTA Pro Ultra",
    category: "stations",
    price: 4999,
    originalPrice: 5999,
    image: "https://images.pexels.com/photos/518530/pexels-photo-518530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    badge: "Nouveau",
    description: "Station électrique Capacité de 6 kWh à 30 kWh | Sortie de 6 900 W",
    specs: ["6 kWh - 30 kWh extensible", "6 900 W de sortie", "LFP ultra-longue durée", "Charge 5 000 W"],
    rating: 4.9,
    reviews: 523,
    isNew: true,
    capacity: "6 kWh",
    power: "6 900 W"
  },
  {
    id: "delta-2",
    name: "EcoFlow DELTA 2",
    category: "stations",
    price: 799,
    originalPrice: 999,
    image: "https://images.pexels.com/photos/518530/pexels-photo-518530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    description: "La station électrique polyvalente pour la maison et l'extérieur",
    specs: ["1 024 Wh", "1 800 W de sortie", "LFP 3 000 cycles", "Charge 1 000 W"],
    rating: 4.8,
    reviews: 3456,
    isPopular: true,
    capacity: "1 024 Wh",
    power: "1 800 W"
  },
  {
    id: "delta-2-max",
    name: "EcoFlow DELTA 2 Max",
    category: "stations",
    price: 1299,
    originalPrice: 1599,
    image: "https://images.pexels.com/photos/518530/pexels-photo-518530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    description: "Grande capacité pour une alimentation longue durée",
    specs: ["2 048 Wh", "2 400 W de sortie", "LFP 3 000 cycles", "Extensible jusqu'à 6 kWh"],
    rating: 4.9,
    reviews: 2187,
    isPopular: true,
    capacity: "2 048 Wh",
    power: "2 400 W"
  },
  {
    id: "river-2-pro",
    name: "EcoFlow RIVER 2 Pro",
    category: "stations",
    price: 499,
    originalPrice: 699,
    image: "https://images.pexels.com/photos/518530/pexels-photo-518530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    description: "Légère et puissante pour vos aventures",
    specs: ["768 Wh", "800 W de sortie", "LFP 3 000 cycles", "Charge 1H"],
    rating: 4.7,
    reviews: 1876,
    isSale: true,
    capacity: "768 Wh",
    power: "800 W"
  },
  {
    id: "river-2-max",
    name: "EcoFlow RIVER 2 Max",
    category: "stations",
    price: 399,
    originalPrice: 549,
    image: "https://images.pexels.com/photos/518530/pexels-photo-518530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    description: "La solution compacte pour le camping et les sorties",
    specs: ["512 Wh", "500 W de sortie", "LFP 3 000 cycles"],
    rating: 4.7,
    reviews: 2103,
    isSale: true,
    capacity: "512 Wh",
    power: "500 W"
  },

  // Panneaux solaires
  {
    id: "panneau-400w-rigide",
    name: "Panneau Solaire Rigide 400 W",
    category: "panneaux",
    price: 379,
    originalPrice: 399,
    image: "https://images.pexels.com/photos/35647780/pexels-photo-35647780.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    description: "Panneau rigide haute efficacité pour installation fixe",
    specs: ["400 W", "Rendement 23%", "IP68", "Cellules monocristallines"],
    rating: 4.8,
    reviews: 967,
    power: "400 W"
  },
  {
    id: "panneau-220w-portable",
    name: "Panneau Solaire Portable 220 W",
    category: "panneaux",
    price: 249,
    originalPrice: 499,
    image: "https://images.pexels.com/photos/35647780/pexels-photo-35647780.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    description: "Panneau portable pliable pour le camping et la randonnée",
    specs: ["220 W", "Rendement 25%", "IP68", "Design bifacial", "Ultra-léger"],
    rating: 4.9,
    reviews: 1234,
    isPopular: true,
    isSale: true,
    power: "220 W"
  },
  {
    id: "panneau-160w-flexible",
    name: "Panneau Solaire Flexible 160 W",
    category: "panneaux",
    price: 179,
    originalPrice: 179,
    image: "https://images.pexels.com/photos/35647780/pexels-photo-35647780.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    description: "Panneau flexible, s'adapte à toutes les surfaces courbes",
    specs: ["160 W", "Rendement 23%", "IP68", "Flexibilité 258°", "2,3 kg seulement"],
    rating: 4.7,
    reviews: 678,
    power: "160 W"
  },
  {
    id: "panneau-100w-flexible",
    name: "Panneau Solaire Flexible 100 W",
    category: "panneaux",
    price: 129,
    originalPrice: 149,
    image: "https://images.pexels.com/photos/35647780/pexels-photo-35647780.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    description: "Le panneau flexible compact idéal pour les van et camping-cars",
    specs: ["100 W", "Rendement 23%", "IP68", "Ultra-léger"],
    rating: 4.6,
    reviews: 843,
    isSale: true,
    power: "100 W"
  },

  // Kit solaire / Balcon
  {
    id: "stream-kit-balcon",
    name: "Kit Solaire EcoFlow STREAM",
    category: "kits",
    price: 899,
    originalPrice: 1099,
    image: "https://images.pexels.com/photos/35647780/pexels-photo-35647780.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    badge: "Chaud",
    description: "Plug-and-Play, transformez n'importe quel espace en station solaire",
    specs: ["800 W de puissance", "Batterie intégrée", "Installation rapide", "Application EcoFlow"],
    rating: 4.8,
    reviews: 456,
    isNew: true,
    power: "800 W"
  },
  {
    id: "powerstream-kit-3kwh",
    name: "Kit Solaire PowerStream 3 kWh",
    category: "kits",
    price: 2999,
    originalPrice: 3999,
    image: "https://images.pexels.com/photos/35647780/pexels-photo-35647780.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    description: "Kit complet pour réduire votre facture d'électricité",
    specs: ["3 kWh de stockage", "2 × Panneaux 400 W", "Micro-onduleur PowerStream", "Économisez jusqu'à 1 246 €/an"],
    rating: 4.9,
    reviews: 312,
    isPopular: true,
    capacity: "3 kWh"
  },

  // Climatiseurs
  {
    id: "wave-3",
    name: "Climatiseur Portable WAVE 3",
    category: "accessoires",
    price: 899,
    originalPrice: 899,
    image: "https://images.pexels.com/photos/4328296/pexels-photo-4328296.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    badge: "Nouveau",
    description: "1,8 kW de puissance de refroidissement | 2 kW de puissance de chauffage",
    specs: ["6 100 BTU refroidissement", "6 800 BTU chauffage", "44 dB silencieux", "8h autonomie"],
    rating: 4.8,
    reviews: 234,
    isNew: true
  },
  {
    id: "wave-2",
    name: "Climatiseur Portable WAVE 2",
    category: "accessoires",
    price: 1598,
    originalPrice: 1598,
    image: "https://images.pexels.com/photos/4328296/pexels-photo-4328296.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    description: "Refroidissement et chauffage rapide, sans installation",
    specs: ["5 100 BTU refroidissement", "6 100 BTU chauffage", "44 dB ultra silencieux", "8h autonomie"],
    rating: 4.7,
    reviews: 567
  },

  // Réfrigérateur portable
  {
    id: "glacier",
    name: "Réfrigérateur Portable GLACIER",
    category: "accessoires",
    price: 899,
    originalPrice: 899,
    image: "https://images.pexels.com/photos/4328296/pexels-photo-4328296.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    description: "18 glaçons en 12 minutes — Refroidit de 30°C en 15 minutes",
    specs: ["Machine à glaçons intégrée", "Double compartiment", "38 L de capacité", "Refroidissement 40h sans fil"],
    rating: 4.8,
    reviews: 789,
    isPopular: true
  },

  // Reconditionnés
  {
    id: "delta-pro-reconditionne",
    name: "DELTA Pro Reconditionné",
    category: "reconditionnes",
    price: 2099,
    originalPrice: 2999,
    image: "https://images.pexels.com/photos/518530/pexels-photo-518530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    badge: "Reconditionné",
    description: "Produit reconditionné et testé avec soin, aussi performant que neuf",
    specs: ["3 600 Wh", "3 600 W de sortie", "LFP longue durée", "Garantie 2 ans"],
    rating: 4.7,
    reviews: 234,
    isSale: true,
    capacity: "3 600 Wh",
    power: "3 600 W"
  },
  {
    id: "delta-2-reconditionne",
    name: "DELTA 2 Reconditionné",
    category: "reconditionnes",
    price: 549,
    originalPrice: 999,
    image: "https://images.pexels.com/photos/518530/pexels-photo-518530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    badge: "Reconditionné",
    description: "Économisez jusqu'à 899€ sur des produits reconditionnés certifiés",
    specs: ["1 024 Wh", "1 800 W de sortie", "LFP 3 000 cycles", "Garantie 1 an"],
    rating: 4.6,
    reviews: 145,
    isSale: true,
    capacity: "1 024 Wh",
    power: "1 800 W"
  },
];

export const categories = [
  { id: "stations", name: "Stations Électriques", icon: "⚡", description: "Portable et puissante" },
  { id: "panneaux", name: "Panneaux Solaires", icon: "☀️", description: "Énergie propre" },
  { id: "kits", name: "Kits Solaires", icon: "🏠", description: "Solutions complètes" },
  { id: "accessoires", name: "Accessoires", icon: "🔌", description: "Complétez votre équipement" },
  { id: "reconditionnes", name: "Reconditionnés", icon: "♻️", description: "Économique et écologique" },
];

export const navCategories = [
  {
    label: "Maison",
    items: [
      { name: "Stations Électriques", href: "/stations" },
      { name: "Kits Solaires Maison", href: "/kits" },
      { name: "DELTA Pro Ultra", href: "/produits/delta-pro-ultra" },
      { name: "Smart Home Panel", href: "/produits/smart-home-panel" },
    ]
  },
  {
    label: "Extérieur",
    items: [
      { name: "RIVER 2 Series", href: "/produits/river-2" },
      { name: "Panneaux Solaires Portables", href: "/panneaux" },
      { name: "Réfrigérateur GLACIER", href: "/produits/glacier" },
      { name: "Climatiseur WAVE", href: "/produits/wave-3" },
    ]
  },
  {
    label: "Produits",
    items: [
      { name: "Toutes les Stations", href: "/stations" },
      { name: "Tous les Panneaux", href: "/panneaux" },
      { name: "Tous les Kits Solaires", href: "/kits" },
      { name: "Reconditionnés", href: "/reconditionnes" },
    ]
  },
  {
    label: "Avis",
    items: [
      { name: "Avis Clients", href: "/avis" },
      { name: "Tests & Comparatifs", href: "/blog" },
    ]
  },
  {
    label: "Blog",
    items: [
      { name: "Guides d'achat", href: "/blog" },
      { name: "Conseils énergie solaire", href: "/blog" },
      { name: "Actualités EcoFlow", href: "/blog" },
    ]
  },
];

export const reviews = [
  {
    id: 1,
    author: "Alexander Ritter",
    rating: 5,
    date: "2024-12-15",
    product: "DELTA 2 Max",
    text: "Excellent produit ! La DELTA 2 Max est incroyable. La taille est juste ce qu'il me faut. Ce que j'adore, c'est sa double charge solaire et ses deux ports de batterie en plus.",
    avatar: "AR"
  },
  {
    id: 2,
    author: "Erik Scheil",
    rating: 5,
    date: "2024-11-28",
    product: "DELTA 3 Classic",
    text: "Je ne supportais pas les coupures de courant avant de découvrir EcoFlow. Leurs stations électriques portables sont incroyables ! Je peux maintenant connecter tous mes appareils.",
    avatar: "ES"
  },
  {
    id: 3,
    author: "Mika Höhrmann",
    rating: 5,
    date: "2024-11-10",
    product: "RIVER 2 Pro",
    text: "Une panne de courant ? Aucun souci, grâce à mon EcoFlow RIVER ! Avec tous ses ports et sorties, ce n'est pas juste un appareil puissant – c'est le roi du multitâche !",
    avatar: "MH"
  },
  {
    id: 4,
    author: "Eduardo Ramirez",
    rating: 5,
    date: "2024-10-22",
    product: "DELTA 2",
    text: "Je suis toujours impressionné par mon EcoFlow. Il complémente parfaitement mon Airfryer Philips compact, qui a besoin de 1 500 watts. La DELTA 2 gère cela facilement.",
    avatar: "ER"
  },
  {
    id: 5,
    author: "Wayne Keys",
    rating: 5,
    date: "2024-10-05",
    product: "DELTA Pro",
    text: "Trois ans avec EcoFlow dans les conditions extrêmes d'Australie, et pas une seule déception. La performance est irréprochable, même dans les conditions les plus dures.",
    avatar: "WK"
  },
  {
    id: 6,
    author: "Sasha De",
    rating: 4,
    date: "2024-09-18",
    product: "Panneau 220W",
    text: "Les panneaux solaires EcoFlow sont vraiment efficaces. Installation facile, rendement excellent. Très satisfait de mon achat, je recommande vivement.",
    avatar: "SD"
  },
];

export const blogPosts = [
  {
    id: 1,
    title: "Chargeur solaire vs batterie solaire vs batterie externe : quelles différences ?",
    excerpt: "Découvrez les différences clés entre ces trois types de solutions pour ne pas vous tromper lors de votre achat.",
    image: "https://images.pexels.com/photos/35647780/pexels-photo-35647780.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500",
    date: "2024-12-10",
    category: "Guide d'achat",
    readTime: "8 min"
  },
  {
    id: 2,
    title: "LiFePO4 et les batteries EcoFlow, ce qu'il faut savoir",
    excerpt: "Tout sur la technologie LiFePO4 qui équipe les meilleures stations électriques EcoFlow et pourquoi c'est un avantage majeur.",
    image: "https://images.pexels.com/photos/518530/pexels-photo-518530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500",
    date: "2024-11-25",
    category: "Technologie",
    readTime: "6 min"
  },
  {
    id: 3,
    title: "Comparaison EcoFlow DELTA 2, Max et Pro : prix et utilisation",
    excerpt: "Quel modèle DELTA choisir selon vos besoins ? Notre guide complet compare les trois références de la gamme.",
    image: "https://images.pexels.com/photos/518530/pexels-photo-518530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500",
    date: "2024-11-08",
    category: "Comparatif",
    readTime: "10 min"
  },
  {
    id: 4,
    title: "Quel type de batterie pour un système solaire 6 000 W ?",
    excerpt: "Vous planifiez une installation solaire de grande capacité ? Voici comment choisir la bonne batterie de stockage.",
    image: "https://images.pexels.com/photos/35647780/pexels-photo-35647780.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500",
    date: "2024-10-30",
    category: "Installation",
    readTime: "12 min"
  },
  {
    id: 5,
    title: "Branchement batterie en parallèle ou en série, comment faire ?",
    excerpt: "Comprendre le câblage de vos batteries solaires en parallèle ou en série pour optimiser votre installation.",
    image: "https://images.pexels.com/photos/35647780/pexels-photo-35647780.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500",
    date: "2024-10-15",
    category: "Tutoriel",
    readTime: "7 min"
  },
  {
    id: 6,
    title: "Batterie lithium ou solaire ? Comparaison et prix",
    excerpt: "Choisir entre une batterie lithium classique et une batterie solaire peut être complexe. On vous simplifie la décision.",
    image: "https://images.pexels.com/photos/518530/pexels-photo-518530.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500",
    date: "2024-09-28",
    category: "Guide d'achat",
    readTime: "9 min"
  },
];

export const whyBuyItems = [
  { icon: "🏆", title: "Fidélité récompensée", desc: "Gagnez des EcoCredits à chaque achat et profitez de réductions exclusives." },
  { icon: "💳", title: "Paiement en plusieurs fois", desc: "Étalez vos paiements avec Affirm ou PayPal, sans frais cachés." },
  { icon: "🛡️", title: "Assistance client à vie", desc: "Notre équipe est disponible 7j/7 pour vous aider à tout moment." },
  { icon: "↩️", title: "30 jours pour changer d'avis", desc: "Retour gratuit et remboursement intégral sous 30 jours, sans questions." },
  { icon: "📋", title: "Garantie 5 ans", desc: "Tous nos produits sont couverts par une garantie constructeur de 5 ans." },
  { icon: "☀️", title: "Kits solaires", desc: "Des solutions solaires complètes pour la maison et l'extérieur." },
  { icon: "🚚", title: "Livraison rapide et gratuite", desc: "Livraison gratuite en France métropolitaine en 3 à 7 jours ouvrés." },
  { icon: "🔒", title: "Paiement sécurisé", desc: "Transactions sécurisées avec cryptage SSL et multiples moyens de paiement." },
];

export const mediaLogos = [
  { name: "Forbes", text: "Forbes" },
  { name: "Bloomberg", text: "Bloomberg" },
  { name: "Wall Street Journal", text: "Wall Street Journal" },
  { name: "TIME", text: "TIME" },
  { name: "CHIP", text: "CHIP" },
  { name: "Connect", text: "Connect" },
];

export const awards = [
  { name: "TIME Best Inventions", count: "×3" },
  { name: "iF Design Awards", count: "×9" },
  { name: "CES Innovation Awards", count: "×6" },
  { name: "Red Dot Design Awards", count: "×10" },
  { name: "UX Design Award", count: "×1" },
  { name: "TIME GreenTech 2025", count: "×1" },
];

export const faqs = [
  {
    q: "Les stations électriques portables sont-elles sûres à utiliser ?",
    a: "Oui, les stations électriques portables EcoFlow sont sûres, tant que l'on respecte les bonnes pratiques. Il est essentiel de les garder au sec pour éviter tout risque d'électrocution. Utilisées correctement, elles offrent une alimentation fiable en toute sécurité, que ce soit à la maison ou en déplacement."
  },
  {
    q: "Quelle est la durée de vie d'une station électrique portable EcoFlow ?",
    a: "Les modèles dotés de batteries LiFePO4, comme ceux de la gamme EcoFlow DELTA, offrent jusqu'à 6 500 cycles de charge avant de perdre en capacité. Cela signifie que vous pouvez utiliser votre station pendant 10 ans, voire plus, si vous en prenez soin."
  },
  {
    q: "Peut-on recharger la station pendant son utilisation ?",
    a: "Oui, c'est tout à fait possible. Les stations EcoFlow sont conçues pour se recharger tout en alimentant d'autres appareils. Il suffit de veiller à ce que la puissance consommée ne dépasse pas la puissance entrante."
  },
  {
    q: "Quelle est la différence entre une station électrique portable et un générateur ?",
    a: "Un générateur produit de l'électricité, tandis qu'une station électrique portable stocke l'énergie que vous lui fournissez. En ajoutant des panneaux solaires à une station EcoFlow, elle devient un générateur solaire autonome, sans carburant ni entretien."
  },
  {
    q: "Quel modèle EcoFlow choisir selon mes besoins ?",
    a: "Pour une utilisation mobile comme le camping, une station de la gamme EcoFlow RIVER convient parfaitement. Pour une alimentation domestique ou professionnelle, optez pour une EcoFlow DELTA Max ou DELTA Pro. L'important est d'évaluer vos besoins énergétiques pour choisir une station adaptée."
  },
  {
    q: "Une station électrique portable EcoFlow est-elle silencieuse ?",
    a: "Les stations EcoFlow sont remarquablement silencieuses, avec un niveau sonore moyen d'environ 45 dB, soit l'équivalent d'un murmure ou d'une bibliothèque. Contrairement aux générateurs à carburant, elles ne produisent ni bruit agressif ni fumée."
  },
];
