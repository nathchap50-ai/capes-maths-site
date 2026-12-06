/**
 * Configuration centralisée des versions, liens de téléchargement et dépôts.
 * Pour publier une nouvelle version ou migrer vers Cloudflare R2 plus tard,
 * il suffit de mettre à jour ce fichier.
 */

export const SITE = {
  name: 'CAPES Maths',
  domain: 'capes.lepixelai.fr',
  url: 'https://capes.lepixelai.fr',
  description:
    'MathPalette et Lemme : deux outils simples pour rédiger et réviser les mathématiques en préparant le CAPES (Windows et macOS).',
  githubProfile: 'https://github.com/nathchap50-ai',
};

/**
 * Dépôt GitHub public hébergeant les Releases binaires (.exe et .dmg).
 * Note : le code source de MathPalette peut rester dans un dépôt privé ;
 * seul le dépôt de releases ci-dessous doit être public pour autoriser
 * le téléchargement direct sans connexion GitHub.
 */
const RELEASE_REPO = 'nathchap50-ai/capes-maths-site';
const MATHPALETTE_TAG = 'mathpalette-v0.1.1';
const RELEASE_BASE = `https://github.com/${RELEASE_REPO}/releases/download/${MATHPALETTE_TAG}`;

/** Un fichier d'installation proposé au téléchargement. */
export interface Telechargement {
  os: string;
  shortLabel: string;
  buttonLabel: string;
  filename: string;
  size: string;
  requirement: string;
  sha256: string;
  url: string;
}

export const MATHPALETTE = {
  name: 'MathPalette',
  version: '0.1.1',
  releaseDate: '6 décembre 2026',
  tag: MATHPALETTE_TAG,
  webUrl: '/mathpalette/',
  releasesPageUrl: `https://github.com/${RELEASE_REPO}/releases/tag/${MATHPALETTE_TAG}`,
  downloads: {
    windows: {
      os: 'Windows',
      shortLabel: 'Windows (.exe)',
      buttonLabel: 'Télécharger pour Windows',
      filename: 'MathPalette_0.1.1_x64-setup.exe',
      size: '3,0 Mo',
      requirement: 'Windows 10 ou 11 (64 bits) · sans droits administrateur',
      sha256: '4328ab901b544923ef0c5300904422f885251e9e74de4a385bdf36bfdb8ad8ce',
      url: `${RELEASE_BASE}/MathPalette_0.1.1_x64-setup.exe`,
    },
    macos: {
      os: 'macOS',
      shortLabel: 'macOS (.dmg)',
      buttonLabel: 'Télécharger pour macOS',
      filename: 'MathPalette_0.1.1_universal.dmg',
      size: '7,1 Mo',
      requirement: 'macOS (Apple Silicon & Intel · universel)',
      sha256: 'c208fc5e9a199029798ab604614a9c8af06b1d304d1fbd4617153aa743e8a890',
      url: `${RELEASE_BASE}/MathPalette_0.1.1_universal.dmg`,
    },
  },
};

export interface RoadmapStep {
  title: string;
  detail: string;
  state: 'done' | 'current' | 'upcoming' | 'milestone';
}

const LEMME_TAG = 'lemme-v0.1.0';
const LEMME_BASE = `https://github.com/${RELEASE_REPO}/releases/download/${LEMME_TAG}`;

export const LEMME = {
  name: 'Lemme',
  status: 'Disponible',
  version: '0.1.0',
  releaseDate: '6 décembre 2026',
  tag: LEMME_TAG,
  session: 'CAPES 2027',
  githubUrl: 'https://github.com/nathchap50-ai/lemme-capes',
  releasesPageUrl: `https://github.com/${RELEASE_REPO}/releases/tag/${LEMME_TAG}`,
  downloads: {
    windows: {
      os: 'Windows',
      shortLabel: 'Windows (.exe)',
      buttonLabel: 'Télécharger pour Windows',
      filename: 'Lemme_0.1.0_x64-setup.exe',
      size: '6,7 Mo',
      requirement: 'Windows 10 ou 11 (64 bits) · sans droits administrateur',
      sha256: 'cd5ca2317ba11bfc203219c08ab797033b0b41ea070f30603fa1324b6fac495f',
      url: `${LEMME_BASE}/Lemme_0.1.0_x64-setup.exe`,
    },
    macos: {
      os: 'macOS',
      shortLabel: 'macOS (.dmg)',
      buttonLabel: 'Télécharger pour macOS',
      filename: 'Lemme_0.1.0_universal.dmg',
      size: '16,1 Mo',
      requirement: 'macOS 10.13 ou plus récent (Apple Silicon et Intel · universel)',
      sha256: '73b0748ed91fc94f59927ce4075061135b69f2762fb3d02fa7981c17f6a76f07',
      url: `${LEMME_BASE}/Lemme_0.1.0_universal.dmg`,
    },
  } satisfies Record<'windows' | 'macos', Telechargement>,
  tagline:
    '« J’ouvre l’application, je sais quoi travailler aujourd’hui et, si j’ai davantage de temps, je peux approfondir librement. »',
  roadmap: [
    {
      title: 'Cahier des charges et programmes 2027',
      detail: 'Voies bac+3 et bac+5, CAFEP compris, profils d’épreuves et droits des sources.',
      state: 'done',
    },
    {
      title: 'Direction graphique « le cahier, avec le chemin »',
      detail: 'Maquettes validées, typographie éditoriale et lisibilité au calme.',
      state: 'done',
    },
    {
      title: 'Application bureau et moteur de séances',
      detail: 'Planification quotidienne, répétition espacée (FSRS) et stockage local.',
      state: 'done',
    },
    {
      title: 'Première version Windows et macOS',
      detail: 'Installeurs .exe et .dmg à télécharger sur cette page.',
      state: 'done',
    },
    {
      title: 'Relecture mathématique des contenus',
      detail: 'Les fiches rédigées pour Lemme restent marquées « à relire » tant qu’un humain ne les a pas vérifiées.',
      state: 'current',
    },
  ] satisfies RoadmapStep[],
};
