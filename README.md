# capes.lepixelai.fr — MathPalette & Lemme

Site vitrine et portail de téléchargement pour **MathPalette** (Windows, macOS et version web) et **Lemme** (préparation au CAPES de mathématiques, Windows et macOS).

## Commandes locales

```bash
npm install
npm run dev      # aperçu local sur http://127.0.0.1:4321
npm run check    # vérification TypeScript / Astro
npm run build    # génération statique dans dist/
```

## Mettre à jour les liens de téléchargement

Toutes les versions, tailles de fichiers, empreintes SHA-256 et URLs de téléchargement (MathPalette et Lemme) sont regroupées dans `src/data/releases.ts`. Les installateurs de Lemme sont publiés sous l’étiquette `lemme-vX.Y.Z` ; ils sont construits par le workflow « Installateurs » du dépôt `lemme-capes` (Windows) et en local pour le `.dmg` universel.

**Publier une nouvelle version de Lemme** (une fois publiée `vX.Y.Z` dans `lemme-capes` par `npm run publier`) :

```bash
npm run publier-lemme -- X.Y.Z   # version lemme-vX.Y.Z ici, fichiers, empreintes, releases.ts, vérification, commit
git push                         # Cloudflare Pages remet le site en ligne
```

- **Aujourd’hui :** les installeurs `.exe` et `.dmg` sont hébergés dans les **GitHub Releases** de ce dépôt public (`nathchap50-ai/capes-maths-site`), ce qui permet de garder le dépôt du code source de MathPalette privé.
- **Plus tard (commercial / Cloudflare R2) :** il suffit de remplacer `RELEASE_BASE` dans `src/data/releases.ts` par l’URL publique de votre bucket Cloudflare R2.

## Mettre à jour la version web de MathPalette

La version web statique de MathPalette est servie dans `public/mathpalette/` (accessible sur `/mathpalette/`).

Après une mise à jour dans le projet MathPalette :

```bash
cd "/Users/nathan/Documents/Codex/2026-12-05/matpalette-portage/outputs/MathPalette"
npm run build
rm -rf "/Users/nathan/Documents/Site web CAPES /public/mathpalette"
cp -R dist "/Users/nathan/Documents/Site web CAPES /public/mathpalette"
```

## Déploiement sur Cloudflare Pages

1. Connecter le dépôt GitHub `nathchap50-ai/capes-maths-site` dans **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Paramètres de build :
   - **Build command :** `npm run build`
   - **Build output directory :** `dist`
3. Dans l’onglet **Custom domains**, ajouter `capes.lepixelai.fr` (Cloudflare crée automatiquement l’enregistrement DNS CNAME sur `lepixelai.fr` et le certificat HTTPS).
