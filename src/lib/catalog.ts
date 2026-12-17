export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  category: "Pisos" | "Remodelaciones" | "Pérgolas y Decks" | "Jardines y WPC";
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  category: "Pisos" | "Remodelaciones" | "Pérgolas y Decks" | "Jardines y WPC";
  area: string;
  description: string;
  image: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "pisos-vinilicos",
    title: "Pisos Vinílicos y Revestimientos",
    shortTitle: "Pisos Vinílicos",
    category: "Pisos",
    summary:
      "Instalación profesional de piso vinílico SPC/LVT resistente al agua, porcelanato tipo madera y zócalos con nivelación de precisión.",
    highlights: [
      "Piso vinílico SPC 100% resistente a humedad",
      "Porcelanato formato madera y gran formato",
      "Nivelación, zócalos y transiciones limpias",
    ],
    image: "/images/pisos.jpg",
    imageAlt: "Instalación de piso vinílico SPC tono roble natural en sala moderna",
  },
  {
    id: "remodelaciones",
    title: "Remodelaciones en General",
    shortTitle: "Remodelaciones",
    category: "Remodelaciones",
    summary:
      "Transformación integral de interiores, cocinas, baños, fachadas y espacios comerciales con acabados arquitectónicos contemporáneos.",
    highlights: [
      "Cocinas modernas, top de cuarzo y mobiliario",
      "Remodelación de baños y enchapes de lujo",
      "Fachadas, pintura arquitectónica e iluminación",
    ],
    image: "/images/remodelacion.jpg",
    imageAlt: "Remodelación de cocina contemporánea con isla de cuarzo y madera",
  },
  {
    id: "pergolas-decks",
    title: "Pérgolas, Terrazas y Decks",
    shortTitle: "Pérgolas y Decks",
    category: "Pérgolas y Decks",
    summary:
      "Diseño y construcción de pérgolas en estructura metálica y madera, cubiertas de policarbonato y decks para áreas sociales.",
    highlights: [
      "Estructuras en acero, madera tratada y WPC",
      "Techos en policarbonato alveolar o sólido",
      "Decks exteriores de bajo mantenimiento",
    ],
    image: "/images/pergola.jpg",
    imageAlt: "Pérgola contemporánea en acero negro y madera con deck exterior",
  },
  {
    id: "tablaroca-wpc",
    title: "Tablaroca, Cielo Falso y Paneles WPC",
    shortTitle: "Tablaroca y WPC",
    category: "Jardines y WPC",
    summary:
      "Divisiones en tablaroca, cielos falsos en gypsum o PVC con iluminación LED indirecta y revestimientos con paneles acanalados WPC.",
    highlights: [
      "Cielo falso en gypsum con cajillos LED",
      "Paneles acanalados WPC para paredes de acento",
      "Divisiones acústicas y nichos arquitectónicos",
    ],
    image: "/images/wpc-cielo.jpg",
    imageAlt: "Pared revestida en paneles acanalados WPC y cielo falso con luz LED",
  },
  {
    id: "jardines-grama",
    title: "Diseño de Jardines, Grama y Follaje Sintético",
    shortTitle: "Jardines y Grama",
    category: "Jardines y WPC",
    summary:
      "Paisajismo residencial, instalación de grama sintética de apariencia natural, muros verdes de follaje y caminerías decorativas.",
    highlights: [
      "Grama sintética de alta densidad y drenaje",
      "Muros verdes y follaje sintético UV",
      "Caminerías, gravilla y luminarias de jardín",
    ],
    image: "/images/jardin.jpg",
    imageAlt: "Jardín residencial con grama sintética, caminería y muro verde",
  },
  {
    id: "sistemas-riego",
    title: "Sistemas de Riego Automatizados",
    shortTitle: "Sistemas de Riego",
    category: "Jardines y WPC",
    summary:
      "Riego automático por aspersión y goteo con programadores inteligentes para mantener tus áreas verdes impecables ahorrando agua.",
    highlights: [
      "Aspersores emergentes y riego por goteo",
      "Controladores automáticos programables",
      "Diseño hidráulico a medida por zonas",
    ],
    image: "/images/riego.jpg",
    imageAlt: "Sistema de riego automatizado por aspersión en jardín residencial",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-sala-escalon",
    title: "Residencia Escalón · Sala Integral",
    location: "Col. Escalón, San Salvador",
    category: "Pisos",
    area: "95 m²",
    description: "Piso vinílico SPC roble natural, pared acanalada en WPC y cielo falso con iluminación LED cálida.",
    image: "/images/hero.jpg",
  },
  {
    id: "proj-pisos-spc",
    title: "Apartamento Mirador · Piso SPC",
    location: "Antiguo Cuscatlán",
    category: "Pisos",
    area: "72 m²",
    description: "Renovación completa de pisos con duela vinílica SPC de alto tráfico y zócalo minimalista negro.",
    image: "/images/pisos.jpg",
  },
  {
    id: "proj-cocina-santa-tecla",
    title: "Cocina Contemporánea · Cuarzo & Nogal",
    location: "Santa Tecla",
    category: "Remodelaciones",
    area: "38 m²",
    description: "Remodelación integral de cocina abierta con isla de cuarzo, carpintería en nogal y porcelanato piedra.",
    image: "/images/remodelacion.jpg",
  },
  {
    id: "proj-bano-travertino",
    title: "Baño Principal · Acabado Travertino",
    location: "Nuevo Cuscatlán",
    category: "Remodelaciones",
    area: "18 m²",
    description: "Porcelanato gran formato tipo travertino, mueble flotante en roble y mampara de vidrio templado.",
    image: "/images/bano.jpg",
  },
  {
    id: "proj-pergola-terraza",
    title: "Terraza Social · Pérgola y Deck",
    location: "Lomas de San Francisco",
    category: "Pérgolas y Decks",
    area: "46 m²",
    description: "Pérgola en acero estructural y madera tratada, cubierta de policarbonato y deck compuesto.",
    image: "/images/pergola.jpg",
  },
  {
    id: "proj-wpc-cielo",
    title: "Muro de Entretenimiento · WPC & LED",
    location: "San Benito, San Salvador",
    category: "Jardines y WPC",
    area: "28 m²",
    description: "Paneles acanalados WPC tono roble cálido integrados con cajillo en gypsum y tira LED indirecta.",
    image: "/images/wpc-cielo.jpg",
  },
  {
    id: "proj-jardin-patio",
    title: "Patio Urbano · Grama y Muro Verde",
    location: "Ciudad Merliot",
    category: "Jardines y WPC",
    area: "54 m²",
    description: "Grama sintética de 35 mm, pasos en concreto con gravilla blanca y follaje sintético en muro perimetral.",
    image: "/images/jardin.jpg",
  },
  {
    id: "proj-riego-jardin",
    title: "Jardín Residencial · Riego Automático",
    location: "Zaragoza, La Libertad",
    category: "Jardines y WPC",
    area: "140 m²",
    description: "Sistema de riego por aspersión emergente dividido en 3 zonas con temporizador automático.",
    image: "/images/riego.jpg",
  },
];

export const GALLERY_CATEGORIES = [
  "Todos",
  "Pisos",
  "Remodelaciones",
  "Pérgolas y Decks",
  "Jardines y WPC",
] as const;

export const SERVICE_TITLES = SERVICES.map((s) => s.title);

export const COMMON_ZONES = [
  "San Salvador",
  "Col. Escalón",
  "San Benito",
  "Antiguo Cuscatlán",
  "Santa Tecla",
  "Nuevo Cuscatlán",
  "Ciudad Merliot",
  "Zaragoza",
];
