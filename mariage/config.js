/*
 * Informations du mariage, communes à la plateforme et aux invitations.
 * Modifiez ici les lieux, horaires, textes et photos : toutes les invitations
 * se mettent à jour automatiquement (les QR codes déjà envoyés restent valables).
 */
window.MARIAGE = {
  maries: { elle: "Maria-Kristina", lui: "Yannick", monogramme: ["MK", "Y"] },

  // Les deux familles et le nombre d'invités prévu pour chacune, par moment.
  familles: [
    { code: "N", nom: "Famille Nkoumou" },
    { code: "H", nom: "Famille Happy" }
  ],
  quotas: { v: { N: 200, H: 200 }, s: { N: 200, H: 200 } },

  // Moments qui s'excluent : un foyer invité au vin d'honneur ne l'est pas à la soirée.
  exclusifs: ["v", "s"],

  // Adresse publique du site (GitHub Pages). Sert à fabriquer les liens des QR codes.
  siteUrl: "https://yannickhappy86-lgtm.github.io/Mon-budget-/mariage/",

  // Confirmation de présence
  // Numéro WhatsApp qui reçoit les réponses (format international sans + ni espaces, ex. "237690000000").
  // Vide : l'invité choisit lui-même le contact à qui envoyer sa réponse.
  rsvpWhatsapp: "33768181831",
  rsvpDate: "2027-06-15",
  rsvpAvant: "15 juin 2027",

  // Minutes d'avance demandées aux invités
  accueilAvant: 30,

  // Moment auquel on attribue les tables, et date où l'invité découvre sa table
  momentTables: "s",
  revelationTable: "2027-07-24T00:00:00",

  // Les moments du mariage. La lettre (code) sert dans les QR codes : ne pas la changer.
  moments: [
    { code: "d", nom: "Cérémonie de la dot", court: "Dot", date: "2027-07-22", debut: "16:00", fin: "23:00",
      lieu: "Chez la famille Nkoumou", adresse: "Rue 7.911 · Simbock · Yaoundé", carte: "Simbock, Yaoundé, Cameroun", note: "" },
    { code: "m", nom: "Mariage civil", court: "Mairie", date: "2027-07-24", debut: "", fin: "",
      lieu: "Hôtel de ville de Yaoundé", adresse: "Yaoundé", carte: "Hôtel de ville de Yaoundé, Cameroun", note: "Horaire précisé prochainement" },
    { code: "v", nom: "Discours & vin d'honneur", court: "Vin d'honneur", date: "2027-07-24", debut: "", fin: "",
      lieu: "Hôtel de ville de Yaoundé", adresse: "Vin d'honneur sur place, à l'hôtel de ville", carte: "Hôtel de ville de Yaoundé, Cameroun",
      note: "Lieu du discours et horaires précisés prochainement" },
    { code: "s", nom: "Soirée de mariage", court: "Soirée", date: "2027-07-24", debut: "18:30", fin: "",
      lieu: "Salle des fêtes Venice Hall", adresse: "Omnisports · Yaoundé", carte: "Venice Hall, Omnisports, Yaoundé, Cameroun", note: "" }
  ],

  // Les textes de l'invitation-film
  textes: {
    histoire: [
      { titre: "Il y a des rencontres qui changent tout.", texte: "La nôtre a commencé simplement, et elle est devenue notre plus belle histoire." },
      { titre: "Deux familles, un seul chapitre.", texte: "Les familles Nkoumou et Happy s'apprêtent à n'en former qu'une. Et nous voulons écrire cette page avec vous." }
    ],
    ponctualite: {
      titre: "Le film commence à l'heure",
      texte: [
        "C'est une chose qui nous tient sincèrement à cœur : chaque cérémonie commencera à l'heure exacte inscrite sur cette invitation. Nous serons là, prêts, et nous ne retarderons aucun moment.",
        "Nous avons rêvé chaque instant de ces journées avec vous à nos côtés. Ce serait un vrai regret que vous manquiez l'échange de nos consentements, notre entrée ou nos premiers mots à cause d'un retard.",
        "Alors, s'il vous plaît, arrivez en avance. Votre ponctualité sera le plus beau des cadeaux que vous puissiez nous faire."
      ]
    },
    enfants: {
      titre: "Une célébration entre adultes",
      texte: [
        "Nous aimons beaucoup vos enfants, mais nous avons fait le choix d'une célébration réservée aux adultes et aux jeunes à partir de 12 ans.",
        "À l'exception de nos jeunes cousins, aucun enfant de moins de 12 ans ne pourra être accueilli. Merci de tout cœur pour votre compréhension : profitez de ce moment rien que pour vous."
      ]
    }
  },

  // Photos du shooting (février) : déposer les fichiers dans mariage/photos/
  // puis lister leurs noms ici, ex. ["photos/01.jpg", "photos/02.jpg"].
  // Elles deviennent les images des scènes du film, dans l'ordre.
  photos: [],

  // Noms proposés pour les tables (pierres précieuses)
  pierres: ["Diamant", "Rubis", "Émeraude", "Saphir", "Perle", "Améthyste", "Topaze", "Opale",
    "Grenat", "Jade", "Ambre", "Onyx", "Turquoise", "Citrine", "Tourmaline", "Aigue-marine",
    "Corail", "Quartz rose", "Lapis-lazuli", "Ivoire", "Nacre", "Péridot", "Agate", "Jaspe",
    "Morganite", "Spinelle", "Tanzanite", "Alexandrite", "Kunzite", "Rhodolite", "Cornaline", "Malachite",
    "Obsidienne", "Labradorite", "Aventurine", "Zircon", "Béryl", "Rhodochrosite", "Calcédoine", "Hématite",
    "Iolite", "Sodalite", "Pyrite", "Fluorite", "Chrysoprase", "Héliotrope", "Ammolite", "Larimar"]
};

/* Encodage partagé des invitations (nom, personnes, moments, table) dans le lien. */
window.InvitCodec = {
  encode(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let bin = "";
    bytes.forEach(b => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  },
  decode(str) {
    const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64 + "===".slice((b64.length + 3) % 4));
    const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }
};
