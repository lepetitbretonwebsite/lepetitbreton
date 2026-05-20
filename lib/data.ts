export type MenuItem = {
  name: string;
  description: string;
  price: string;
  signature?: boolean;
};

export type MenuGroup = {
  title?: string;
  items: MenuItem[];
};

// ---------- GALETTES SALÉES ----------
export const galettesGroups: MenuGroup[] = [
  {
    title: "Les classiques",
    items: [
      {
        name: "Jambon-Fromage",
        description: "Au choix : jambon-fromage, œuf-fromage ou jambon-œuf",
        price: "7,50",
      },
      {
        name: "Andouille ou Saucisse Fromage",
        description: "Andouille de Guéméné ou saucisse, emmental fondu",
        price: "8,90",
      },
      {
        name: "La Complète",
        description: "Jambon blanc, œuf miroir, emmental",
        price: "9,50",
      },
    ],
  },
  {
    title: "Les spéciales",
    items: [
      {
        name: "Défensive",
        description: "Viande hachée, emmental, pommes de terre, brie, œuf",
        price: "13,50",
      },
      {
        name: "Sentinelle",
        description:
          "Viande hachée, confit d'oignons, emmental, crème, roquefort, salade",
        price: "14,50",
        signature: true,
      },
      {
        name: "Montagnarde",
        description: "Lardons, emmental, confit d'oignons, brie, pommes de terre",
        price: "13,90",
      },
      {
        name: "Pevar Fromaj",
        description: "Emmental, roquefort, brie, chèvre, salade",
        price: "13,50",
      },
      {
        name: "Breizh'caiola",
        description: "Lardons, champignons, poivrons, mozzarella, crème",
        price: "13,90",
      },
      {
        name: "Forestière",
        description: "Poulet, champignons, emmental, crème, salade",
        price: "12,50",
      },
      {
        name: "Normande",
        description: "Chèvre, pommes caramélisées, salade",
        price: "11,50",
      },
      {
        name: "L'Armoricaine",
        description: "Saumon fumé, épinards à la crème, citron",
        price: "14,50",
        signature: true,
      },
      {
        name: "Lagertha",
        description: "Saumon fumé, chèvre, citron, ciboulette",
        price: "13,50",
      },
      {
        name: "March'ad",
        description:
          "Champignons, pommes de terre, épinards, tomates, poivrons, salade",
        price: "12,50",
      },
      {
        name: "Guéménoise",
        description:
          "Andouille de Guéméné, emmental, pommes de terre, confit d'oignons, salade",
        price: "14,50",
        signature: true,
      },
      {
        name: "Malouine",
        description: "Saucisse, épinards, confit d'oignons, œuf",
        price: "14,50",
      },
    ],
  },
];

export const galettesSupplements = {
  premium: {
    label: "Saumon, andouille, saucisse, viande hachée, lardons",
    price: "4",
  },
  standard: { label: "Autre supplément", price: "2" },
};

// ---------- CRÊPES SUCRÉES ----------
export const crepesGroups: MenuGroup[] = [
  {
    title: "Les traditions",
    items: [
      {
        name: "Beurre-Sucre · Cassonade",
        description: "Beurre demi-sel de baratte, sucre roux ou cassonade",
        price: "4,50",
      },
      {
        name: "Chocolat ou Nutella",
        description: "Chocolat noir fondu ou Nutella",
        price: "5,50",
      },
      {
        name: "Chocolat blanc",
        description: "Chocolat blanc fondu",
        price: "6,50",
      },
      {
        name: "Caramel beurre salé maison",
        description: "Notre caramel au beurre salé de Guérande",
        price: "5,50",
        signature: true,
      },
      {
        name: "Nutella-Banane",
        description: "Nutella, banane fraîche",
        price: "7,50",
      },
      {
        name: "Crème de marron",
        description: "Crème de marron de l'Ardèche",
        price: "5,50",
      },
      {
        name: "Citron sucre",
        description: "Jus de citron jaune frais, sucre fin",
        price: "5,50",
      },
      {
        name: "Miel",
        description: "Miel artisanal de Bretagne",
        price: "5,50",
      },
      {
        name: "Frangipane",
        description: "Crème d'amandes maison",
        price: "6,50",
      },
      {
        name: "Pommes-Cannelle",
        description: "Pommes poêlées, cannelle",
        price: "6,50",
      },
      {
        name: "Confiture au choix",
        description: "Fraise, abricot, framboise, myrtille",
        price: "5,50",
      },
      {
        name: "Flambée",
        description: "Au choix : rhum, Grand Marnier, calvados ou cognac",
        price: "7,50",
      },
    ],
  },
  {
    title: "Les spéciales",
    items: [
      {
        name: "Raffaello",
        description: "Chocolat blanc, coco râpée, pralin, chantilly",
        price: "9,90",
      },
      {
        name: "Mont Blanc",
        description: "Crème de marron, chantilly, amandes grillées",
        price: "9,90",
      },
      {
        name: "Choco'Nutt",
        description: "Chocolat, amandes grillées, noix, chantilly",
        price: "9,90",
      },
      {
        name: "Pom'Salidou",
        description:
          "Pommes caramélisées, caramel beurre salé maison, glace vanille",
        price: "9,90",
        signature: true,
      },
      {
        name: "Suz'Anne",
        description:
          "Marmelade d'orange maison, chocolat, flambée au Grand Marnier",
        price: "9,90",
        signature: true,
      },
      {
        name: "Banoffee",
        description: "Caramel beurre salé maison, banane, spéculoos, chantilly",
        price: "9,90",
        signature: true,
      },
      {
        name: "Trio-Choc",
        description: "Chocolat noir, chocolat blanc, glace chocolat",
        price: "9,90",
      },
      {
        name: "Café Gourmand",
        description: "Espresso et assortiment de mini-crêpes",
        price: "8,50",
      },
    ],
  },
];

// ---------- SALADES ----------
export const salades: MenuItem[] = [
  {
    name: "Balardine",
    description:
      "Salade, jambon, champignons, tomates, pommes de terre, poivrons, œuf",
    price: "12,50",
  },
  {
    name: "La Végé",
    description:
      "Salade, tomates, oignons rouges, poivrons, champignons, pommes de terre",
    price: "10,50",
  },
  {
    name: "Marine",
    description:
      "Saumon fumé, pommes de terre, salade, tomates, citron, ciboulette",
    price: "12,50",
  },
];

// ---------- OMELETTES ----------
export const omelettesTiers: MenuItem[] = [
  { name: "1 ingrédient", description: "Une garniture au choix", price: "9,50" },
  {
    name: "2 ingrédients",
    description: "Deux garnitures au choix",
    price: "10,50",
  },
  {
    name: "3 ingrédients",
    description: "Trois garnitures au choix",
    price: "11,50",
  },
];

export const omelettesIngredients = [
  "Jambon",
  "Emmental",
  "Poulet",
  "Lardons",
  "Pommes de terre",
  "Champignons",
  "Épinards",
  "Tomates",
];

// ---------- FORMULES ----------
export type Formule = {
  title: string;
  when: string;
  price: string;
  highlight?: boolean;
  steps: { label: string; options: string[] }[];
};

export const formules: Formule[] = [
  {
    title: "Brunch du dimanche",
    when: "Tous les dimanches de 11h à 17h",
    price: "26,90",
    highlight: true,
    steps: [
      { label: "Une galette au choix", options: ["selon la carte"] },
      { label: "Une crêpe au choix", options: ["selon la carte"] },
      { label: "Une boisson fraîche", options: ["cidre, jus, soda"] },
      { label: "Une boisson chaude", options: ["café, thé, chocolat"] },
    ],
  },
  {
    title: "Formule du midi",
    when: "Du lundi au vendredi · 11h30 – 14h30 (hors jours fériés)",
    price: "15,90",
    steps: [
      {
        label: "Galette salée au choix",
        options: [
          "Œuf, jambon, fromage",
          "Œuf, poulet, fromage",
          "Andouille ou saucisse, fromage",
          "Champignons, poivrons, tomate, salade",
          "Chèvre, miel, noix, salade",
        ],
      },
      {
        label: "Crêpe sucrée au choix",
        options: [
          "Beurre-sucre",
          "Citron-sucre",
          "Nutella",
          "Chocolat",
          "Caramel beurre salé maison",
          "Confiture au choix",
          "Crème de marron",
          "Miel",
        ],
      },
      {
        label: "Boisson au choix",
        options: [
          "Bolée de cidre",
          "Jus de pomme",
          "Verre de vin (blanc, rouge, rosé)",
          "25 cl de bière blonde",
        ],
      },
    ],
  },
];

// ---------- GLACES ----------
export const glacesGroups: MenuGroup[] = [
  {
    title: "Les coupes",
    items: [
      {
        name: "Dame Blanche",
        description: "Glace vanille, chocolat chaud, chantilly, amandes",
        price: "8,50",
      },
      {
        name: "Banana Split",
        description:
          "Glaces vanille, chocolat, fraise — banane, chocolat, chantilly",
        price: "9,50",
      },
      {
        name: "Triple Caramélite",
        description:
          "Glace caramel, caramel beurre salé maison, pommes caramélisées, chantilly, spéculoos",
        price: "9,50",
        signature: true,
      },
      {
        name: "Chocolat ou Café Liégeois",
        description: "Glace, chantilly, sauce au choix",
        price: "7,90",
      },
    ],
  },
  {
    title: "Les boules",
    items: [
      {
        name: "2 boules au choix",
        description: "Sélectionnées parmi nos parfums",
        price: "4,90",
      },
      {
        name: "3 boules au choix",
        description: "Sélectionnées parmi nos parfums",
        price: "6,50",
      },
    ],
  },
];

export const glacesParfums = [
  "Vanille",
  "Chocolat",
  "Rhum raisin",
  "Citron",
  "Menthe-chocolat",
  "Fraise",
  "Pistache",
  "Caramel",
  "Café",
];

// ---------- BOISSONS ----------
export const boissonsGroups: MenuGroup[] = [
  {
    title: "Apéritifs",
    items: [
      { name: "Pommeau", description: "12cl", price: "5,50" },
      { name: "Kir", description: "12cl", price: "5,50" },
      { name: "Kir Breton", description: "12cl — au cidre", price: "4,50" },
      { name: "Martini", description: "Blanc ou rouge — 5cl", price: "5,00" },
      { name: "Pastis · Ricard", description: "2cl", price: "3,50" },
    ],
  },
  {
    title: "Cidres",
    items: [
      {
        name: "Bolée de cidre brut",
        description: "À la pression — 25cl",
        price: "3,50",
      },
      {
        name: "Bolée de cidre doux",
        description: "À la pression — 25cl",
        price: "3,50",
      },
      {
        name: "Pichet de cidre",
        description: "Brut ou doux — 50cl",
        price: "7,00",
      },
      {
        name: "Cidre artisanal Kerné",
        description: "Brut ou doux — 75cl",
        price: "14,50",
        signature: true,
      },
      { name: "Cidre rosé", description: "75cl", price: "16,50" },
      { name: "Poiré", description: "75cl", price: "16,50" },
    ],
  },
  {
    title: "Bières",
    items: [
      {
        name: "Blonde pression",
        description: "25cl / 50cl",
        price: "4,00 / 7,50",
      },
      { name: "Monaco", description: "25cl / 50cl", price: "4,00 / 7,50" },
      { name: "Panaché", description: "25cl / 50cl", price: "4,00 / 7,50" },
      {
        name: "Bières bretonnes",
        description: "Blonde, blanche ou IPA — 33cl",
        price: "6,50",
      },
    ],
  },
  {
    title: "Boissons fraîches",
    items: [
      {
        name: "Jus de pommes artisanal",
        description: "25cl / 1L",
        price: "5,00 / 14,50",
      },
      {
        name: "Breizh Cola · Breizh Thé",
        description: "33cl",
        price: "5,00",
      },
      {
        name: "Eau minérale plate ou gazeuse",
        description: "50cl / 1L",
        price: "5,00 / 7,50",
      },
      {
        name: "Sodas & jus de fruits",
        description: "Coca, Coca Zéro, Limonade, Orangina, Perrier, jus",
        price: "5,00",
      },
      {
        name: "Thé glacé maison",
        description: "50cl — infusé maison",
        price: "6,50",
      },
    ],
  },
  {
    title: "Boissons chaudes",
    items: [
      {
        name: "Café · Noisette · Décaféiné · Allongé",
        description: "Torréfaction artisanale parisienne",
        price: "2,20",
      },
      {
        name: "Thé · Infusions",
        description: "Sélection Mariage Frères",
        price: "4,50",
      },
      {
        name: "Café crème · Chocolat chaud",
        description: "Au choix",
        price: "4,50",
      },
      {
        name: "Cappuccino",
        description: "Espresso, mousse de lait",
        price: "5,00",
      },
    ],
  },
];

// ---------- VINS & COCKTAILS ----------
export type Wine = {
  name: string;
  color: "Rouge" | "Blanc" | "Rosé";
  region: string;
  sizes: { size: string; price: string }[];
};

export const wines: Wine[] = [
  {
    name: "Côtes du Rhône",
    color: "Rouge",
    region: "Vallée du Rhône",
    sizes: [
      { size: "14cl", price: "5,00" },
      { size: "25cl", price: "8,50" },
      { size: "50cl", price: "16,50" },
      { size: "75cl", price: "25,00" },
    ],
  },
  {
    name: "Chardonnay",
    color: "Blanc",
    region: "Bourgogne",
    sizes: [
      { size: "14cl", price: "5,00" },
      { size: "25cl", price: "8,50" },
      { size: "50cl", price: "16,50" },
      { size: "75cl", price: "25,00" },
    ],
  },
  {
    name: "Côtes de Provence",
    color: "Rosé",
    region: "Provence",
    sizes: [
      { size: "14cl", price: "5,00" },
      { size: "25cl", price: "8,50" },
      { size: "50cl", price: "16,50" },
      { size: "75cl", price: "25,00" },
    ],
  },
];

export const barGroups: MenuGroup[] = [
  {
    title: "Digestifs",
    items: [
      {
        name: "Get 27 · Baileys · Calvados · Cognac · Rhum · Whisky · Vodka",
        description: "Au choix — 4cl",
        price: "7,00",
      },
    ],
  },
  {
    title: "Cocktails maison",
    items: [
      {
        name: "Breizh Spritz",
        description: "Liqueur d'orange, cidre brut, eau gazeuse",
        price: "8,00",
        signature: true,
      },
      {
        name: "Breizh Mojito",
        description:
          "Rhum blanc, sirop de pomme, menthe, citron vert, eau gazeuse",
        price: "8,00",
        signature: true,
      },
      {
        name: "Breizh Fizz",
        description: "Liqueur de fleur de sureau, cidre brut, eau gazeuse",
        price: "8,00",
      },
    ],
  },
  {
    title: "Mocktails",
    items: [
      {
        name: "Virgin Mojito",
        description: "Menthe, citron vert, sirop, eau gazeuse",
        price: "6,50",
      },
      {
        name: "Cocktail de jus de fruits",
        description: "Mélange du jour, sans alcool",
        price: "6,00",
      },
    ],
  },
];

// ---------- REVIEWS ----------
export type Review = {
  name: string;
  date: string;
  rating: number;
  text: string;
  source: "Google" | "TripAdvisor" | "TheFork";
  localGuide?: boolean;
  reviewCount?: number;
};

export const reviews: Review[] = [
  {
    name: "Martine Laurenco",
    date: "Il y a 2 mois",
    rating: 5,
    text: "Cadre très agréable et équipe super sympa. Délicieux et bon rapport qualité prix !!! Galettes bien garnies. On s'est régalé. Je reviendrai sans aucun doute.",
    source: "Google",
    localGuide: true,
    reviewCount: 59,
  },
  {
    name: "Béatrice Le Menach",
    date: "Il y a 6 mois",
    rating: 5,
    text: "Superbe découverte à la sortie du travail. Accueil génial, souriant. Le gérant et la serveuse sont très sympathiques. Les galettes sont bien garnies et bonnes, les crêpes sont délicieuses. J'y retournerai. Bravo. À bientôt. Kenavo.",
    source: "Google",
    localGuide: true,
    reviewCount: 687,
  },
  {
    name: "KicHigA",
    date: "Il y a 6 mois",
    rating: 5,
    text: "Crêpes très bonnes, excellent rapport qualité/prix ! Parfait pour une pause goûter sucrée.",
    source: "Google",
    localGuide: true,
    reviewCount: 46,
  },
  {
    name: "Pascal Nunes",
    date: "Il y a 5 mois",
    rating: 5,
    text: "Un accueil chaleureux et discret, une belle salle que l'on ne devine pas de l'extérieur, un large choix sur la carte, des produits frais, le bon goût et la générosité sont au rendez-vous. J'ai testé des classiques : galette complète et crêpe au beurre salé et me suis vraiment régalé. Les prix sont très accessibles par rapport à la moyenne du quartier. Je recommande d'y aller les yeux fermés !",
    source: "Google",
    localGuide: false,
    reviewCount: 9,
  },
  {
    name: "Véronique Tison",
    date: "Novembre 2025",
    rating: 5,
    text: "Voici une charmante crêperie où l'ambiance est chaleureuse. Les crêpes sont légères et copieuses. Les produits sont frais et de qualité. Je recommande la crêpe Salidou, avec son caramel beurre salé maison, c'est un délice. L'équipe de la crêperie est adorable et très à l'écoute. Un endroit qui vaut vraiment le détour !",
    source: "Google",
    localGuide: true,
    reviewCount: 18,
  },
  {
    name: "Virginie Bonhomme",
    date: "Novembre 2025",
    rating: 5,
    text: "Accueil et service très agréables. Crêpe salée aux saveurs et quantités bien équilibrées (crêpe La Malouine testée). Bon rapport Qualité/Prix. Et j'ai également apprécié le mobilier, qui grâce à une chaise/fauteuil confortable rajoute du confort à un bon moment culinaire.",
    source: "Google",
    localGuide: true,
    reviewCount: 20,
  },
];
