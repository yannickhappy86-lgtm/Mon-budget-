/*
 * Informations du mariage, communes à la plateforme et aux invitations.
 * Modifiez ici les lieux, horaires et photos : toutes les invitations
 * se mettent à jour automatiquement (les QR codes restent valables).
 */
window.MARIAGE = {
  maries: { elle: "Maria-Kristina", lui: "Yannick", monogramme: ["MK", "Y"] },

  // Adresse publique du site (GitHub Pages). Sert à fabriquer les liens des QR codes.
  siteUrl: "https://yannickhappy86-lgtm.github.io/Mon-budget-/mariage/",

  // Numéro WhatsApp qui reçoit les confirmations (format international sans + ni espaces,
  // ex. "237690000000"). Laisser vide pour masquer le bouton de confirmation.
  rsvpWhatsapp: "",
  rsvpAvant: "30 juin 2027",

  // Moment auquel on attribue les tables
  momentTables: "s",
  // Date à partir de laquelle l'invité découvre sa table (heure locale de l'invité)
  revelationTable: "2027-07-24T00:00:00",

  // Les moments du mariage. La lettre (code) sert dans les QR codes : ne pas la changer.
  moments: [
    {
      code: "d",
      nom: "Cérémonie de la dot",
      court: "Dot",
      date: "2027-07-22",
      debut: "16:00",
      fin: "23:00",
      lieu: "Chez la famille Nkoumou",
      adresse: "Rue 7.911 · Simbock · Yaoundé",
      carte: "Simbock, Yaoundé, Cameroun",
      note: "",
      style: "rose"
    },
    {
      code: "m",
      nom: "Mariage civil",
      court: "Mairie",
      date: "2027-07-24",
      debut: "",
      fin: "",
      lieu: "Hôtel de ville de Yaoundé",
      adresse: "Yaoundé",
      carte: "Hôtel de ville de Yaoundé, Cameroun",
      note: "Horaire précisé prochainement",
      style: "creme"
    },
    {
      code: "v",
      nom: "Discours & vin d'honneur",
      court: "Vin d'honneur",
      date: "2027-07-24",
      debut: "",
      fin: "",
      lieu: "Hôtel de ville de Yaoundé",
      adresse: "Vin d'honneur sur place, à l'hôtel de ville",
      carte: "Hôtel de ville de Yaoundé, Cameroun",
      note: "Lieu du discours et horaires précisés prochainement",
      style: "creme"
    },
    {
      code: "s",
      nom: "Soirée de mariage",
      court: "Soirée",
      date: "2027-07-24",
      debut: "18:30",
      fin: "",
      lieu: "Salle des fêtes Venice Hall",
      adresse: "Omnisports · Yaoundé",
      carte: "Venice Hall, Omnisports, Yaoundé, Cameroun",
      note: "",
      style: "bordeaux"
    }
  ],

  // Photos du shooting (février) : déposer les fichiers dans mariage/photos/
  // puis lister leurs noms ici, ex. ["photos/01.jpg", "photos/02.jpg"].
  // La première sert de photo de couverture du coffret.
  photos: [],

  // Noms proposés pour les tables
  pierres: ["Diamant", "Rubis", "Émeraude", "Saphir", "Perle", "Améthyste", "Topaze", "Opale",
    "Grenat", "Jade", "Ambre", "Onyx", "Turquoise", "Citrine", "Tourmaline", "Aigue-marine",
    "Corail", "Quartz rose", "Lapis-lazuli", "Ivoire", "Nacre", "Péridot", "Agate", "Jaspe"]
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
