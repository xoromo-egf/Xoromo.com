/* =========================================================
   XOROMO — CONFIGURATION DE LA BOUTIQUE
   C'est le SEUL fichier à modifier pour démarrer.
   ========================================================= */
window.XOROMO_CONFIG = {

  /* ---------- 1. Firebase (recommandé) ----------
     Rempli = les produits modifiés dans l'admin apparaissent
     tout de suite pour tous les clients, et les commandes
     arrivent dans l'onglet « Commandes » de l'admin.
     Laissé vide = mode simple : catalogue lu dans catalogue.json
     (voir LISEZMOI.md).
     Copiez ici les valeurs de : Console Firebase > Paramètres du
     projet > Vos applications > Application Web > Configuration. */
    firebase: {
    apiKey: "AIzaSyAkXH21SPK991W9p6PUQsKOnGD86kBUbQ0",
    authDomain: "xoromo-egf.firebaseapp.com",
    projectId: "xoromo-egf",
    storageBucket: "xoromo-egf.firebasestorage.app",
    messagingSenderId: "307089819430",
    appId: "1:307089819430:web:534b0e4a6fd1d0da2823e7"
  },

  /* ---------- 2. Code admin du mode simple ----------
     Utilisé seulement si Firebase n'est pas rempli.
     Avec Firebase, on se connecte avec e-mail + mot de passe. */
  codeAdmin: "1727",

  /* ---------- 3. Paramètres par défaut ----------
     Modifiables ensuite dans Admin > Paramètres. */
  parametres: {
    nomBoutique: "Xoromo",
    slogan: "Votre boutique en ligne, livrée chez vous",
    devise: "FCFA",
    whatsapp: "221777115724",          // sans + ni espaces
    email: "xoromo.egf@gmail.com",
    facebook: "",                       // lien de votre page Facebook
    waveNumero: "777115724",
    waveLien: "",                       // lien de paiement marchand Wave (optionnel)
    orangeMoneyNumero: "777115724",
    paiementLivraison: true,
    livraisonGratuiteDes: 0,            // 0 = jamais gratuite
    zones: [
      { nom: "Dakar Plateau / Médina", prix: 1000 },
      { nom: "Dakar (autres quartiers)", prix: 1500 },
      { nom: "Parcelles / Guédiawaye / Pikine", prix: 2000 },
      { nom: "Keur Massar / Rufisque", prix: 2500 },
      { nom: "Diamniadio / Bargny", prix: 3000 },
      { nom: "Régions (expédition)", prix: 3500 },
      { nom: "Retrait en boutique", prix: 0 }
    ],
    annonce: "Livraison rapide à Dakar • Paiement Wave, Orange Money ou à la livraison"
  }
};
