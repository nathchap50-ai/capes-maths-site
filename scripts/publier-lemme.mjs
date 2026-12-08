#!/usr/bin/env node
/**
 * Publie une version validée de Lemme sur capes.lepixelai.fr :
 *
 *   npm run publier-lemme -- 0.2.0 [chemin/vers/Lemme_0.2.0_universal.dmg]
 *
 * 1. récupère l'installateur Windows et les notes de la version `vX.Y.Z` du dépôt `lemme-capes`
 *    (construite par sa construction « Installateurs »), ainsi que le .dmg universel s'il y est ;
 *    sinon le .dmg universel est pris au chemin donné (construit en local) ;
 * 2. crée la version `lemme-vX.Y.Z` de ce dépôt avec les deux fichiers, leurs empreintes SHA-256 et les notes ;
 * 3. met à jour le bloc LEMME de `src/data/releases.ts` (version, date, fichiers, tailles, empreintes) ;
 * 4. vérifie le site (`npm run check`, `npm run build`) et commite.
 *
 * Il reste à pousser (`git push`) : Cloudflare Pages republie alors le site.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'nathchap50-ai/capes-maths-site';
const SOURCE = 'nathchap50-ai/lemme-capes';
const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const executer = (cmd, args, opts = {}) => execFileSync(cmd, args, { cwd: racine, encoding: 'utf8', ...opts });
const montrer = (cmd, args) => execFileSync(cmd, args, { cwd: racine, stdio: 'inherit' });
const arret = (message) => {
  console.error(`\n${message}\n`);
  process.exit(1);
};

const [version, dmgLocal] = process.argv.slice(2);
if (!version || !/^\d+\.\d+\.\d+$/.test(version)) arret('Usage : npm run publier-lemme -- 0.2.0 [chemin du .dmg universel]');
const etiquette = `lemme-v${version}`;
if (executer('git', ['status', '--porcelain']).trim()) arret('Le dépôt du site a des modifications non commitées.');
if (executer('gh', ['release', 'list', '--repo', SITE, '--json', 'tagName', '--jq', '.[].tagName']).split('\n').includes(etiquette)) {
  arret(`La version ${etiquette} existe déjà sur le site.`);
}

// 1. Fichiers et notes de la version source.
const source = JSON.parse(executer('gh', ['release', 'view', `v${version}`, '--repo', SOURCE, '--json', 'body,assets,isDraft,targetCommitish']));
if (source.isDraft) arret(`La version v${version} de ${SOURCE} est encore en brouillon.`);
const dossier = mkdtempSync(join(tmpdir(), 'lemme-'));
const exe = `Lemme_${version}_x64-setup.exe`;
const dmg = `Lemme_${version}_universal.dmg`;
const noms = source.assets.map((a) => a.name);
if (!noms.includes(exe)) arret(`${exe} absent de la version v${version} de ${SOURCE}.`);
montrer('gh', ['release', 'download', `v${version}`, '--repo', SOURCE, '--pattern', exe, '--dir', dossier]);
if (noms.includes(dmg)) montrer('gh', ['release', 'download', `v${version}`, '--repo', SOURCE, '--pattern', dmg, '--dir', dossier]);
else if (dmgLocal && existsSync(dmgLocal) && basename(dmgLocal) === dmg) copyFileSync(dmgLocal, join(dossier, dmg));
else arret(`${dmg} introuvable : donne son chemin (construit avec « npm run tauri build -- --target universal-apple-darwin --bundles dmg »).`);

const fichier = (nom) => {
  const chemin = join(dossier, nom);
  const octets = readFileSync(chemin);
  return {
    chemin,
    nom,
    sha256: createHash('sha256').update(octets).digest('hex'),
    taille: `${(statSync(chemin).size / 1048576).toFixed(1).replace('.', ',')} Mo`
  };
};
const win = fichier(exe);
const mac = fichier(dmg);
console.log(readdirSync(dossier).join('\n'));

// 2. Version du site.
const commit = executer('git', ['ls-remote', `git@github.com:${SOURCE}.git`, `refs/tags/v${version}^{}`]).split('\t')[0].slice(0, 7);
const notes = [
  `Lemme ${version}, l'application pour préparer le CAPES externe de mathématiques (session 2027), pour Windows (64 bits) et macOS (universel Apple Silicon et Intel).`,
  '',
  // Ce qui change ; l'installation est décrite sur le site.
  source.body.split('## Installer')[0].trim(),
  '',
  '| Fichier | SHA-256 |',
  '|---|---|',
  `| \`${win.nom}\` | \`${win.sha256}\` |`,
  `| \`${mac.nom}\` | \`${mac.sha256}\` |`,
  '',
  "Les installateurs ne sont pas signés par un certificat commercial : voir le guide sur https://capes.lepixelai.fr/installation#lemme pour la première ouverture.",
  '',
  `Construit à partir de ${SOURCE}@${commit}.`
].join('\n');
const fichierNotes = join(dossier, 'notes.md');
writeFileSync(fichierNotes, notes);
montrer('gh', ['release', 'create', etiquette, '--repo', SITE, '--title', `Lemme ${version}`, '--notes-file', fichierNotes, '--latest=false', win.chemin, mac.chemin]);

// 3. Données du site.
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const d = new Date();
const date = `${d.getDate()} ${MOIS[d.getMonth()]} ${d.getFullYear()}`;
const cheminDonnees = join(racine, 'src/data/releases.ts');
let ts = readFileSync(cheminDonnees, 'utf8');
const debut = ts.indexOf('const LEMME_TAG');
const fin = ts.indexOf('tagline:', debut);
if (debut < 0 || fin < 0) arret('Bloc LEMME introuvable dans src/data/releases.ts.');
let bloc = ts.slice(debut, fin);
const remplacer = (motif, par) => {
  if (!motif.test(bloc)) arret(`Motif introuvable dans le bloc LEMME : ${motif}`);
  bloc = bloc.replace(motif, par);
};
remplacer(/const LEMME_TAG = '[^']+';/, `const LEMME_TAG = '${etiquette}';`);
remplacer(/version: '[^']+',/, `version: '${version}',`);
remplacer(/releaseDate: '[^']+',/, `releaseDate: '${date}',`);
for (const [os, f] of [['windows', win], ['macos', mac]]) {
  const i = bloc.indexOf(`    ${os}: {`);
  const j = bloc.indexOf('    },', i);
  if (i < 0 || j < 0) arret(`Téléchargement ${os} introuvable.`);
  let sous = bloc.slice(i, j);
  sous = sous
    .replace(/filename: '[^']+',/, `filename: '${f.nom}',`)
    .replace(/size: '[^']+',/, `size: '${f.taille}',`)
    .replace(/sha256: '[^']+',/, `sha256: '${f.sha256}',`)
    .replace(/url: `\$\{LEMME_BASE\}\/[^`]+`,/, `url: \`\${LEMME_BASE}/${f.nom}\`,`);
  bloc = bloc.slice(0, i) + sous + bloc.slice(j);
}
ts = ts.slice(0, debut) + bloc + ts.slice(fin);
writeFileSync(cheminDonnees, ts);

// 4. Vérification et commit.
montrer('npm', ['run', 'check']);
montrer('npm', ['run', 'build']);
montrer('git', ['add', 'src/data/releases.ts']);
montrer('git', ['commit', '-m', `Publie Lemme ${version} : téléchargements Windows et macOS`]);
console.log(`\nLemme ${version} est publiée dans ${SITE} (${etiquette}) et le site est prêt. Pour le mettre en ligne : git push\n`);
