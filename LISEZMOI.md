# Boutique en ligne Xoromo — Guide de mise en route

Tout se fait depuis le téléphone.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | La boutique vue par les clients |
| `admin.html` | Votre espace gérant (produits, commandes, paramètres, import Xoromo EGF) |
| `config.js` | **Le seul fichier à modifier** (WhatsApp, Firebase, code gérant) |
| `catalogue.json` | Le catalogue du mode simple (6 produits d'exemple) |
| `data.js`, `style.css`, `manifest.json`, `icon.svg` | Le fonctionnement du site, à ne pas toucher |
| `firestore.rules` | Les règles de sécurité à coller dans Firebase (mode en ligne) |

---

## 1. Mettre le site en ligne sur GitHub Pages (10 min)

La boutique aura l'adresse **https://xoromo.com** (étape 8). D'abord, on la met sur GitHub.
On passe par une **organisation GitHub** gratuite nommée `xoromo`, rattachée à votre compte actuel.

1. Décompressez `xoromo-boutique.zip` sur le téléphone (appli **Fichiers** > appui long sur le zip > Extraire).
2. Sur github.com (navigateur en **mode ordinateur**), touchez votre photo › **Your organizations › New organization › Free**.
   Nom : `xoromo` (s'il est pris : `xoromo-shop` ou `xoromoshop`). E-mail : xoromo.egf@gmail.com. « My personal account ». Créez.
3. Dans l'organisation : **New repository**. Nom **exactement** `xoromo.github.io` (ou `xoromo-shop.github.io` si vous avez pris ce nom). **Public** › Create.
4. **uploading an existing file** (ou Add file › Upload files) › sélectionnez **tous les fichiers** du dossier décompressé (pas le dossier lui-même) › **Commit changes**.
5. **Settings › Pages** : Source « Deploy from a branch », branche `main`, dossier `/ (root)` › Save.
6. Attendez 1 à 2 minutes et ouvrez https://xoromo.github.io/

Votre appli Xoromo EGF reste dans son dépôt, sans aucun changement.

## 2. Vérifier `config.js`

Votre numéro WhatsApp (+221 77 711 57 24), Wave, Orange Money et votre e-mail sont déjà remplis.
Le reste (lien Facebook, zones de livraison, slogan…) se règle dans **Admin › Paramètres**.

## 3. Ouvrir l'espace gérant

**https://xoromo.com/admin.html** (ou xoromo.github.io/admin.html tant que le domaine n'est pas branché) (lien aussi en bas de la boutique : « Espace gérant »).

- **Mode simple** (par défaut) : code gérant **`1234`**. Changez-le dans `config.js` (`codeAdmin`).
- Supprimez les 6 produits « (exemple) » et ajoutez les vôtres avec leurs photos. Les photos sont réduites automatiquement.

### Le mode simple, comment ça marche ?
Vos modifications restent d'abord **sur votre téléphone**. Pour les publier :
**Admin › Publier › Télécharger catalogue.json**, puis renvoyez ce fichier dans le dépôt `xoromo.github.io` sur GitHub (Upload files › Commit). Les commandes arrivent sur votre WhatsApp.

C'est suffisant pour commencer. Pour ne plus jamais renvoyer de fichier, passez au mode en ligne.

---

## 4. Mode en ligne avec Firebase (recommandé, gratuit)

Avec ce mode, chaque modification est visible **immédiatement** par tous les clients. Les commandes arrivent **aussi** dans l'onglet **Commandes**, avec leur statut, et le stock se met à jour quand vous confirmez une commande.
Vous avez déjà le projet Firebase **xoromo-egf**.

1. **console.firebase.google.com** › projet xoromo-egf.
2. **Firestore Database › Créer une base de données** › mode **production** › région `eur3 (europe)` › Créer.
3. Onglet **Règles** : effacez tout, collez le contenu de `firestore.rules` › **Publier**.
4. **Authentication › Commencer › E-mail/Mot de passe** › Activer › Enregistrer.
   Onglet **Users › Ajouter un utilisateur** : votre e-mail + un mot de passe solide. Ce sera votre connexion gérant.
   Onglet **Settings › Domaines autorisés** : ajoutez `xoromo.github.io`.
5. **⚙️ Paramètres du projet › Vos applications › icône `</>` (Web)** › nom « boutique » › Enregistrer.
   Firebase affiche un bloc `firebaseConfig`. Recopiez **apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId** dans `config.js`, à la section `firebase`.
6. Renvoyez `config.js` sur GitHub (dépôt `xoromo.github.io` › Upload files › Commit).
7. Connectez-vous à l'admin avec votre e-mail. La boutique en ligne démarre vide : ajoutez vos produits ou importez-les depuis Xoromo EGF.

> L'offre gratuite Spark couvre largement une boutique (50 000 lectures et 20 000 écritures par jour).

---

## 5. Lien avec Xoromo EGF

**Admin › Xoromo EGF** :
- Dans Xoromo EGF, faites une **sauvegarde** (fichier .json), puis dans l'admin touchez **Choisir un fichier de sauvegarde**.
  (La boutique a maintenant sa propre adresse, elle ne lit donc plus l'appli directement. C'est aussi ce qui garantit que les deux ne se mélangent pas.)
- Les nouveaux produits arrivent **masqués**. Ajoutez une photo, puis cochez « Visible sur la boutique ».
- Relancez l'import quand vous voulez pour **resynchroniser les prix et le stock** des produits liés.
- Ce qui est importé : nom, prix de détail, stock et catégorie. Les ventes du site **ne descendent pas** automatiquement le stock de Xoromo EGF : enregistrez-les dans Xoromo EGF comme une vente normale.

## 6. Vendre avec votre page Facebook

- Mettez le lien de la boutique dans le bouton de la page (**Modifier le bouton › Acheter / Envoyer un message**) et dans la section « À propos ».
- Chaque produit a un bouton **Partager Facebook / WhatsApp / Copier le lien**. Collez ce lien sous vos publications : le client arrive directement sur le produit.
- Ajoutez le lien de votre page dans **Admin › Paramètres** pour qu'il apparaisse en bas de la boutique.

## 7. Paiement

- **Maintenant** : paiement à la livraison, Wave ou Orange Money. Le site affiche le montant et votre numéro, puis le client envoie la capture sur WhatsApp.
- **Wave Business** : si vous avez un compte marchand, collez votre **lien de paiement** dans Paramètres. Un bouton « Ouvrir Wave et payer » apparaît alors.
- **Plus tard, le paiement automatique** (PayDunya, CinetPay, PayTech) : il faut un compte marchand validé et un petit serveur. On pourra l'ajouter le moment venu.

## 8. Brancher le domaine xoromo.com

Le fichier `CNAME` (déjà dans le zip) indique à GitHub que la boutique répond sur **xoromo.com**.

1. **Chez Porkbun** › Account › Domain Management › xoromo.com › **DNS**.
   Supprimez les lignes déjà présentes de type **A**, **ALIAS** ou **CNAME** (ce sont les pages d'attente de Porkbun), puis ajoutez :

   | Type | Host | Answer |
   |---|---|---|
   | A | *(vide)* | 185.199.108.153 |
   | A | *(vide)* | 185.199.109.153 |
   | A | *(vide)* | 185.199.110.153 |
   | A | *(vide)* | 185.199.111.153 |
   | CNAME | www | xoromo.github.io |

   (Si votre organisation GitHub s'appelle `xoromo-shop`, mettez `xoromo-shop.github.io` dans la dernière ligne.)
2. **Sur GitHub** › dépôt `xoromo.github.io` › **Settings › Pages** › Custom domain : `xoromo.com` › Save.
3. Attendez que GitHub affiche « DNS check successful » (de 10 minutes à quelques heures), puis cochez **Enforce HTTPS**.
4. Si vous utilisez Firebase : Authentication › Settings › Domaines autorisés › ajoutez `xoromo.com` et `www.xoromo.com`.

Ensuite : boutique sur **https://xoromo.com**, espace gérant sur **https://xoromo.com/admin.html**. L'ancienne adresse xoromo.github.io redirige toute seule vers xoromo.com.

---

**Problème ?** Si la boutique affiche « Impossible de charger », vérifiez que **tous** les fichiers sont bien à la racine du dépôt `xoromo.github.io`.
