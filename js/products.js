/**
 * Maison Vélin — product catalog
 * Images are served from /assets/catalog (bundled JPEGs — reliable when using npm start).
 */
const CATALOG = (file) => `assets/catalog/${file}`;

const MAISON_PRODUCTS = [
  {
    id: "watch-aurora",
    name: "Aurora Chronograph",
    category: "watches",
    price: 12800,
    tagline: "Swiss movement, midnight ceramic",
    description:
      "A limited silhouette in matte black ceramic with rose-gold indices. Sapphire crystal, 42-hour power reserve, and a dial finished by hand in our Geneva atelier.",
    images: [CATALOG("01.jpg"), CATALOG("02.jpg"), CATALOG("03.jpg")],
  },
  {
    id: "watch-eclipse",
    name: "Eclipse Slim",
    category: "watches",
    price: 6200,
    tagline: "Ultra-thin steel, moonphase",
    description:
      "Under 8mm thin with a guilloché moonphase disc. Brushed 904L steel case and our soft-touch leather strap sourced from Tuscany.",
    images: [CATALOG("04.jpg"), CATALOG("05.jpg")],
  },
  {
    id: "bracelet-helix",
    name: "Helix Cuff",
    category: "bracelets",
    price: 3400,
    tagline: "18k gold, hand-woven links",
    description:
      "Each link is twisted and polished separately before assembly. A concealed clasp preserves the continuous line of the helix.",
    images: [CATALOG("06.jpg"), CATALOG("07.jpg")],
  },
  {
    id: "bracelet-obsidian",
    name: "Obsidian Bangle",
    category: "bracelets",
    price: 2100,
    tagline: "Onyx inlay, brushed palladium",
    description:
      "Palladium with deep onyx segments and a satin interior for daily comfort. Engraved serial inside the band.",
    images: [CATALOG("08.jpg"), CATALOG("09.jpg")],
  },
  {
    id: "chain-serpent",
    name: "Serpent Chain",
    category: "chains",
    price: 4800,
    tagline: "Snake-link, 24″",
    description:
      "Fluid snake construction in 18k yellow gold. Each scale catches light differently; the clasp is a miniature sculptural seal.",
    images: [CATALOG("10.jpg"), CATALOG("11.jpg")],
  },
  {
    id: "chain-river",
    name: "River Collar",
    category: "chains",
    price: 7200,
    tagline: "Statement collar, mixed metals",
    description:
      "Alternating white and rose gold bars with a hidden magnetic closure. Designed to sit at the collarbone with intentional weight.",
    images: [CATALOG("12.jpg"), CATALOG("14.jpg")],
  },
  {
    id: "anklet-lagune",
    name: "Lagune Anklet",
    category: "anklets",
    price: 980,
    tagline: "Fine chain, pearl droplets",
    description:
      "Delicate cable chain with three freshwater pearls. Adjustable to two lengths; ideal alone or layered.",
    images: [CATALOG("13.jpg"), CATALOG("10.jpg")],
  },
  {
    id: "anklet-solstice",
    name: "Solstice Anklet",
    category: "anklets",
    price: 1450,
    tagline: "Sun motifs, yellow gold",
    description:
      "Micro sunbursts along a rolo chain. Finished with our signature Vélin tag and a secure lobster clasp.",
    images: [CATALOG("14.jpg"), CATALOG("06.jpg")],
  },
  {
    id: "ring-orbit",
    name: "Orbit Signet",
    category: "rings",
    price: 2600,
    tagline: "Engravable, brushed gold",
    description:
      "Low-profile signet with a soft orbital groove. Complimentary monogram or date engraving at purchase.",
    images: [CATALOG("11.jpg"), CATALOG("14.jpg")],
  },
  {
    id: "earring-nova",
    name: "Nova Drops",
    category: "earrings",
    price: 3100,
    tagline: "Diamond dust halo",
    description:
      "Pavé-set drops with a subtle sway. Posts in hypoallergenic titanium with 18k gold jackets.",
    images: [CATALOG("13.jpg"), CATALOG("06.jpg")],
  },
  {
    id: "pendant-aria",
    name: "Aria Pendant",
    category: "pendants",
    price: 1890,
    tagline: "Openwork gold, silk cord",
    description:
      "Hand-pierced motif suspended on adjustable black silk. Also available on a fine chain by request.",
    images: [CATALOG("15.jpg"), CATALOG("03.jpg")],
  },
  {
    id: "cuff-atlas",
    name: "Atlas Cufflinks",
    category: "accessories",
    price: 890,
    tagline: "Lapis and sterling",
    description:
      "Cabochon lapis set in oxidized sterling. T-bar fittings engineered for shirts up to double-weight cotton.",
    images: [CATALOG("01.jpg"), CATALOG("02.jpg")],
  },
];

/** Category labels for filters */
const CATEGORY_LABELS = {
  all: "All",
  watches: "Watches",
  bracelets: "Bracelets",
  chains: "Chains",
  anklets: "Anklets",
  rings: "Rings",
  earrings: "Earrings",
  pendants: "Pendants",
  accessories: "Accessories",
};

function getProductById(id) {
  return MAISON_PRODUCTS.find((p) => p.id === id) || null;
}

function formatPrice(centsOrValue) {
  const n = typeof centsOrValue === "number" ? centsOrValue : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}
