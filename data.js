/* Couche de données : Firebase (si configuré) ou mode simple (catalogue.json + appareil). */
const CFG = window.XOROMO_CONFIG || {};
const FB_VER = "10.12.2";
const LS = {
  produits: "xoromo-shop-produits",
  params: "xoromo-shop-parametres",
  commandes: "xoromo-shop-commandes",
  modifie: "xoromo-shop-modifie"
};

const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { console.warn(e); return false; } };

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

function listeOptions(v) {
  if (typeof v === "string") v = v.split(",");
  if (!Array.isArray(v)) return [];
  const vu = new Set();
  return v.map(x => String(x).trim()).filter(x => x && !vu.has(x.toLowerCase()) && vu.add(x.toLowerCase()));
}

/* Couleurs reconnues pour afficher une pastille */
export const TEINTES = {
  "noir": "#111", "blanc": "#fff", "gris": "#9a9aa0", "rouge": "#d0312d", "bordeaux": "#6d1a2a",
  "rose": "#f19cbb", "fuchsia": "#d4237a", "orange": "#f08a24", "jaune": "#f5cf2b", "beige": "#e3cfa8",
  "crème": "#f6edd9", "creme": "#f6edd9", "marron": "#7a4a26", "chocolat": "#4b2b17", "camel": "#c19a6b",
  "kaki": "#7d7b4f", "vert": "#2e8b57", "vert olive": "#708238", "turquoise": "#2bb3b1", "bleu": "#2a6fb0",
  "bleu ciel": "#87c4ea", "bleu marine": "#1b2a4a", "marine": "#1b2a4a", "violet": "#7b4bb7", "mauve": "#b49bd3",
  "doré": "#d4af37", "dore": "#d4af37", "or": "#d4af37", "argenté": "#c0c0c8", "argent": "#c0c0c8"
};
export const teinte = nom => TEINTES[String(nom).toLowerCase().trim()] || null;

export function normaliserProduit(p) {
  return {
    id: p.id || uid(),
    nom: String(p.nom || "").trim(),
    prix: Math.round(Number(p.prix) || 0),
    prixBarre: p.prixBarre ? Math.round(Number(p.prixBarre)) : null,
    categorie: String(p.categorie || "Divers").trim() || "Divers",
    description: String(p.description || ""),
    images: Array.isArray(p.images) ? p.images.filter(Boolean) : [],
    stock: (p.stock === "" || p.stock === null || p.stock === undefined) ? null : Math.max(0, Math.round(Number(p.stock) || 0)),
    actif: p.actif !== false,
    vedette: !!p.vedette,
    ordre: Number(p.ordre) || 0,
    typeTaille: ["taille", "pointure"].includes(p.typeTaille) ? p.typeTaille : "",
    tailles: listeOptions(p.tailles),
    couleurs: listeOptions(p.couleurs),
    xoromoId: p.xoromoId || null,
    maj: p.maj || Date.now()
  };
}

function fusionParams(p) {
  const d = CFG.parametres || {};
  const r = Object.assign({}, d, p || {});
  if (!Array.isArray(r.zones) || !r.zones.length) r.zones = d.zones || [];
  return r;
}

const fbConfigOk = () => !!(CFG.firebase && CFG.firebase.apiKey && CFG.firebase.projectId);

let fs = null, au = null, db = null, auth = null;

export const DB = {
  mode: "local",

  async init() {
    if (!fbConfigOk()) { this.mode = "local"; return this; }
    try {
      const app = await import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-app.js`);
      fs = await import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-firestore.js`);
      au = await import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-auth.js`);
      const a = app.initializeApp(CFG.firebase);
      db = fs.getFirestore(a);
      auth = au.getAuth(a);
      this.mode = "firebase";
    } catch (e) {
      console.warn("Firebase indisponible, mode simple", e);
      this.mode = "local";
    }
    return this;
  },

  /* ---------- Catalogue ---------- */
  async _catalogueJson() {
    try {
      const r = await fetch("catalogue.json?v=" + Date.now(), { cache: "no-store" });
      if (r.ok) return await r.json();
    } catch {}
    return { parametres: {}, produits: [] };
  },

  async getProduits() {
    if (this.mode === "firebase") {
      const snap = await fs.getDocs(fs.collection(db, "produits"));
      return snap.docs.map(d => normaliserProduit({ ...d.data(), id: d.id }));
    }
    const local = lsGet(LS.produits, null);
    if (local) return local.map(normaliserProduit);
    const cat = await this._catalogueJson();
    return (cat.produits || []).map(normaliserProduit);
  },

  ecouterProduits(cb) {
    if (this.mode !== "firebase") { this.getProduits().then(cb); return () => {}; }
    return fs.onSnapshot(fs.collection(db, "produits"),
      s => cb(s.docs.map(d => normaliserProduit({ ...d.data(), id: d.id }))),
      e => console.warn(e));
  },

  async enregistrerProduit(p) {
    const n = normaliserProduit({ ...p, maj: Date.now() });
    if (this.mode === "firebase") {
      const { id, ...data } = n;
      await fs.setDoc(fs.doc(db, "produits", id), data);
      return n;
    }
    const all = await this.getProduits();
    const i = all.findIndex(x => x.id === n.id);
    if (i >= 0) all[i] = n; else all.push(n);
    if (!lsSet(LS.produits, all)) throw new Error("Mémoire du téléphone pleine : utilisez des photos plus légères ou des liens d'images.");
    lsSet(LS.modifie, true);
    return n;
  },

  async enregistrerPlusieurs(liste) {
    if (this.mode === "firebase") {
      for (let i = 0; i < liste.length; i += 400) {
        const batch = fs.writeBatch(db);
        liste.slice(i, i + 400).forEach(p => {
          const { id, ...data } = normaliserProduit({ ...p, maj: Date.now() });
          batch.set(fs.doc(db, "produits", id), data);
        });
        await batch.commit();
      }
      return;
    }
    const all = await this.getProduits();
    liste.forEach(p => {
      const n = normaliserProduit(p);
      const i = all.findIndex(x => x.id === n.id);
      if (i >= 0) all[i] = n; else all.push(n);
    });
    lsSet(LS.produits, all); lsSet(LS.modifie, true);
  },

  async supprimerProduit(id) {
    if (this.mode === "firebase") { await fs.deleteDoc(fs.doc(db, "produits", id)); return; }
    const all = (await this.getProduits()).filter(x => x.id !== id);
    lsSet(LS.produits, all); lsSet(LS.modifie, true);
  },

  /* ---------- Paramètres ---------- */
  async getParametres() {
    if (this.mode === "firebase") {
      try {
        const d = await fs.getDoc(fs.doc(db, "parametres", "boutique"));
        return fusionParams(d.exists() ? d.data() : {});
      } catch { return fusionParams({}); }
    }
    const local = lsGet(LS.params, null);
    if (local) return fusionParams(local);
    const cat = await this._catalogueJson();
    return fusionParams(cat.parametres);
  },

  async enregistrerParametres(p) {
    if (this.mode === "firebase") { await fs.setDoc(fs.doc(db, "parametres", "boutique"), p); return; }
    lsSet(LS.params, p); lsSet(LS.modifie, true);
  },

  /* ---------- Commandes ---------- */
  async ajouterCommande(c) {
    if (this.mode === "firebase") {
      try { await fs.setDoc(fs.doc(db, "commandes", c.numero), { ...c, statut: "nouvelle" }); return true; }
      catch (e) { console.warn("Commande non enregistrée en ligne", e); return false; }
    }
    const l = lsGet(LS.commandes, []); l.unshift({ ...c, statut: "nouvelle" }); lsSet(LS.commandes, l.slice(0, 50));
    return true;
  },

  async getCommandes() {
    if (this.mode === "firebase") {
      const q = fs.query(fs.collection(db, "commandes"), fs.orderBy("date", "desc"), fs.limit(200));
      const s = await fs.getDocs(q);
      return s.docs.map(d => ({ ...d.data(), numero: d.id }));
    }
    return lsGet(LS.commandes, []);
  },

  async majCommande(numero, patch) {
    if (this.mode === "firebase") { await fs.updateDoc(fs.doc(db, "commandes", numero), patch); return; }
    const l = lsGet(LS.commandes, []); const c = l.find(x => x.numero === numero);
    if (c) Object.assign(c, patch); lsSet(LS.commandes, l);
  },

  /* ---------- Connexion admin ---------- */
  surConnexion(cb) {
    if (this.mode === "firebase") return au.onAuthStateChanged(auth, u => cb(!!u, u && u.email));
    cb(sessionStorage.getItem("xoromo-admin") === "1", "Mode simple");
  },
  async connecter(email, mdp) {
    if (this.mode === "firebase") { await au.signInWithEmailAndPassword(auth, email, mdp); return; }
    if (String(mdp) !== String(CFG.codeAdmin || "1234")) throw new Error("Code incorrect");
    sessionStorage.setItem("xoromo-admin", "1");
  },
  async deconnecter() {
    if (this.mode === "firebase") { await au.signOut(auth); return; }
    sessionStorage.removeItem("xoromo-admin");
  },

  /* ---------- Passage du mode simple à Firebase ---------- */
  async lireModeSimple() {
    const cat = await this._catalogueJson();
    const produits = (lsGet(LS.produits, null) || cat.produits || []).map(normaliserProduit);
    const parametres = lsGet(LS.params, null) || cat.parametres || {};
    return { produits, parametres, local: !!lsGet(LS.produits, null) };
  },
  async transfererVersFirebase(inclureExemples) {
    const { produits, parametres } = await this.lireModeSimple();
    const liste = produits.filter(p => inclureExemples || !String(p.id).startsWith("exemple-"));
    if (liste.length) await this.enregistrerPlusieurs(liste);
    if (parametres && Object.keys(parametres).length) await this.enregistrerParametres(fusionParams(parametres));
    return liste.length;
  },

  /* ---------- Mode simple : publication ---------- */
  aDesModifsLocales() { return this.mode === "local" && !!lsGet(LS.modifie, false); },
  async exporterCatalogue() {
    return { parametres: await this.getParametres(), produits: await this.getProduits(), exporte: new Date().toISOString() };
  },
  oublierModifsLocales() { [LS.produits, LS.params, LS.modifie].forEach(k => localStorage.removeItem(k)); }
};

/* ---------- Utilitaires partagés ---------- */
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const prixF = (n, dev = "FCFA") => Math.round(Number(n) || 0).toLocaleString("fr-FR").replace(/ | /g, " ") + " " + dev;
