/* =====================================================================
   CONFIGURATION DU SITE — c'est le SEUL fichier à modifier
   pour changer les dates, le programme, le menu, le traiteur et le formulaire.
   ===================================================================== */

const CONFIG = {
  // --- Infos générales -------------------------------------------------
  nomEvenement: "Noël de l'IHECF",
  sousTitre: "Une journée magique pour les élèves de l'IHECF Nantes",
  lieu: "IHECF Nantes", // ex : "Campus IHECF, 12 rue ..., Nantes"
  prix: "Après-midi : gratuit · Concours du pull moche : 2 € · Journée complète (jusqu'à 21h, buffet compris) : 10 €, pull moche inclus",

  // Adresse publique du site (affichée avec le QR code dans la partie "Partager")
  urlSite: "https://lepainauchocolat.github.io/noel-ihecf/",

  // Date de l'événement (format AAAA-MM-JJTHH:MM, heure de Paris)
  dateEvenement: "2026-12-18T12:30",

  // Date LIMITE d'inscription : après cette date, le formulaire se ferme
  dateLimiteInscription: "2026-12-10T23:59",

  // Date LIMITE de paiement : sans paiement à cette date, l'élève ne peut pas participer
  dateLimitePaiement: "2026-12-10T23:59",

  // --- Google Form -----------------------------------------------------
  // 1. Dans Google Forms : bouton "Envoyer" > onglet "< >" (intégrer)
  // 2. Copier l'URL qui est dans src="..." et la coller ci-dessous
  //    (elle doit finir par "viewform?embedded=true")
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeWX1zbrp7ROeV9Eq6U2LI_jbyLxPFf8_GebbIeyOr2PgZVqw/viewform?embedded=true",

  // --- Formulaire d'inscription du site ---------------------------------
  // URL de l'application Web Google Apps Script (finit par "/exec").
  // Tant qu'elle est vide, c'est l'ancien Google Form ci-dessus qui s'affiche.
  inscriptionScriptUrl: "https://script.google.com/macros/s/AKfycbwz81IfzbnqmWhj8R6f7gDzVfIjYid4T5xrjZxYbdVeQV-62YpyBvmtC8UpoSEjnz66/exec",

  // Tarifs (en euros) des activités payantes. La journée complète (diner) inclut le pull moche.
  tarifs: { pull: 2, diner: 10 },

  // Listes proposées dans le formulaire (si l'élève reste dîner)
  allergies: [
    "Aucune allergie", "Arachides", "Fruits à coque (noix, noisettes, amandes, pistaches…)",
    "Gluten (blé, seigle, orge, avoine)", "Lait", "Œufs", "Poisson", "Crustacés", "Mollusques",
    "Soja", "Céleri", "Moutarde", "Sésame", "Lupin", "Sulfites (vin, fruits secs…)",
  ],
  regimes: [
    "Aucun régime particulier", "Végétarien (sans viande ni poisson)",
    "Végétalien / vegan (aucun produit d'origine animale)", "Pescétarien (poisson accepté, pas de viande)",
    "Sans porc", "Halal", "Casher", "Sans gluten", "Sans lactose",
  ],

  // --- Programme -------------------------------------------------------
  programme: {
    journee: {
      titre: "La journée",
      horaires: "12h30 – 21h00",
      intro: "Après-midi (12h30 – 16h30) gratuit · Journée complète jusqu'à 21h00 : 10 € (concours du pull moche inclus).",
      activites: [
        { heure: "12h30 – 13h45", titre: "Repas en musique", description: "On lance la journée autour d'un déjeuner en musique : chacun apporte son repas, et on en profite pour distribuer les sweats de l'IHECF !", icone: "🥪" },
        { heure: "13h50 – 14h30", titre: "Loup-garou & jeux", description: "Villageois ou loup-garou ? Venez démasquer les traîtres, ou installez-vous autour d'un jeu de société.", icone: "🐺" },
        { heure: "14h35 – 15h10", titre: "Blind test", description: "Formez votre équipe de 4 et tendez l'oreille : 1 point pour le titre, 1 point pour l'artiste. L'équipe gagnante repart avec un cadeau 🎁", icone: "🎵" },
        { heure: "15h10 – 15h30", titre: "Pause", description: "", icone: "☕" },
        { heure: "15h30 – 16h00", titre: "Quiz de culture générale", description: "Histoire, cinéma, sport, actualité… Mettez vos connaissances en commun par équipes de 4. Un cadeau attend l'équipe gagnante !", icone: "🧠" },
        { heure: "16h00 – 16h45", titre: "Concours du pull moche", description: "Sortez votre pull le plus kitsch !<br><strong>1re manche :</strong> notre jury (Antoine, Morgane et Lucas) sélectionne les 5 finalistes.<br><strong>2e manche :</strong> tout le public vote, sauf les finalistes.<br>🏆 1 gagnant de 4 à 8 participants, 2 gagnants de 9 à 13, 3 gagnants à partir de 14.<br>Participation : 2 € (incluse dans la journée complète).", icone: "🧶" },
        { heure: "17h00 – 17h30", titre: "Secret Santa", description: "L'heure de découvrir qui a pioché votre nom ! Participation gratuite, cadeau de 10 € maximum.", icone: "🎁" },
        { heure: "17h30 – 18h30", titre: "Jeux", description: "", icone: "🎭" },
        { heure: "18h30 – 21h00", titre: "Buffet & animations", description: "", icone: "🍽️" },
      ],
    },
    soiree: {
      titre: "La soirée",
      horaires: "19h00 – 23h00",
      intro: "Dîner sur inscription uniquement.",
      activites: [
        { heure: "19h00", titre: "Apéritif de bienvenue", description: "Cocktails sans alcool, amuse-bouches.", icone: "🥂" },
        { heure: "19h45", titre: "Dîner de Noël", description: "Repas festif préparé par notre traiteur.", icone: "🍽️" },
        { heure: "21h30", titre: "Remise des prix", description: "Résultats du tournoi et du concours de pulls.", icone: "🏆" },
        { heure: "22h00", titre: "Soirée dansante", description: "DJ set et photobooth de Noël.", icone: "🎶" },
        { heure: "23h00", titre: "Fin de la soirée", description: "Merci à tous et joyeuses fêtes !", icone: "✨" },
      ],
    },
  },

  // --- Traiteur --------------------------------------------------------
  traiteur: {
    nom: "E.Leclerc Traiteur",
    slogan: "Le service traiteur de l'E.Leclerc de Saint-Herblain",
    description:
      "Pour notre dîner de Noël, nous faisons confiance au service traiteur de l'E.Leclerc de Saint-Herblain. " +
      "Leur équipe prépare le repas de la soirée, et nous ferons adapter les assiettes " +
      "selon les allergies et régimes alimentaires que vous nous signalez à l'inscription.",
    points: ["Repas préparé par le rayon traiteur", "Alternatives végétariennes", "Adaptations allergies & intolérances"],
    photo: "",     // ex : "images/traiteur.jpg" (laisser "" pour afficher une illustration)
    site: "",      // ex : "https://www.traiteur-exemple.fr"
    instagram: "", // ex : "https://instagram.com/traiteur"
  },

  // --- Menu du dîner ---------------------------------------------------
  menu: {
    heure: "18h30",
    prix: "Inclus dans la journée complète (10 €)", // laisser "" pour masquer
    sections: [
      { titre: "Entrée",  plats: ["Velouté de potimarron & éclats de châtaigne", "Option végétarienne disponible"] },
      { titre: "Plat",    plats: ["Suprême de volaille, sauce aux morilles", "Gratin dauphinois & légumes rôtis", "Alternative végétarienne : risotto aux champignons"] },
      { titre: "Dessert", plats: ["Bûche de Noël chocolat ou fruits rouges"] },
      { titre: "Boissons", plats: ["Jus de fruits, sodas, eau", "Cocktails sans alcool"] },
    ],
    note: "Indiquez bien vos allergies et intolérances dans le formulaire d'inscription : nous adapterons votre assiette.",
  },

  // --- Contact ---------------------------------------------------------
  contact: {
    instagram: "", // ex : "https://instagram.com/bde_ihecf_nantes"
    email: "",     // ex : "bde@exemple.fr"
  },
};
