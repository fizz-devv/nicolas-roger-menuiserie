export const SITE_URL = "https://nicolas-roger-menuiserie.vercel.app";

export const BUSINESS = {
  name: "Nicolas Roger",
  subtitle: "Menuiserie & Plâtrerie",
  legalName: "EIRL Nicolas ROGER Plaquiste/Jointoyeur/Menuisier",
  siret: "882 834 740 00012",
  siren: "882 834 740",
  createdAt: "30 mars 2020",
  owner: "Nicolas Roger",
  category: "Plaquiste · Jointoyeur · Menuisier",
  certification: "Certifié RGE (Qualibat RGE)",
  addressStreet: "458 Rue des Champignons, lieu-dit les Fontaines",
  postalCode: "49160",
  city: "Longué-Jumelles",
  department: "Maine-et-Loire (49)",
  fullAddress: "458 Rue des Champignons, lieu-dit les Fontaines, 49160 Longué-Jumelles",
  phoneDisplay: "06 78 87 74 35",
  phoneHref: "tel:+33678877435",
  email: "nicolas.roger49@orange.fr",
  emailHref: "mailto:nicolas.roger49@orange.fr",
  facebookUrl: "https://www.facebook.com/profile.php?id=100063451283398",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=EIRL+Nicolas+Roger+458+Rue+des+Champignons+49160+Longue-Jumelles",
  geo: {
    latitude: 47.3908,
    longitude: -0.1069,
  },
  rating: {
    value: "5",
    count: 9,
  },
  hours: [
    { days: "Lundi – Vendredi", time: "8h – 19h" },
    { days: "Samedi – Dimanche", time: "Fermé" },
  ],
  hoursSummary: "Lun–Ven : 8h–19h | Sam–Dim : Fermé",
} as const;
