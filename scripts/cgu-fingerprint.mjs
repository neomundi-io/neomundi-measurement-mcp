/** Empreintes des versions de CGU — calcul et vérification.
 *
 * POURQUOI UNE EMPREINTE. Une acceptation doit pouvoir désigner **quel texte
 * exact** a été accepté. Nommer « la version 0.3 » ne suffit pas : un texte
 * peut être retouché sans changer de numéro. Nommer l'URL ne suffit pas non
 * plus : la page change de balisage avec le thème.
 *
 * On épingle donc l'empreinte SHA-256 du **texte canonique** — le fichier
 * Markdown de ce dépôt, dont la page publiée est dérivée. Une acceptation qui
 * enregistre cette empreinte reste vérifiable des années plus tard, sans
 * archiver une copie du document auprès de chaque participant.
 *
 * AUCUNE DÉPENDANCE, aucune infrastructure : `node:crypto` et `node:fs`.
 *
 *   node scripts/cgu-fingerprint.mjs            # vérifie le registre
 *   node scripts/cgu-fingerprint.mjs --compute  # recalcule et affiche
 */
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
export const REGISTRY = join(root, 'legal', 'cgu-versions.json');

/** Empreinte d'un fichier du dépôt, par son chemin relatif à la racine.
 *
 * Les octets sont lus tels quels : aucune normalisation de fin de ligne, car
 * normaliser reviendrait à faire correspondre deux textes différents.
 */
export function fingerprint(relativePath) {
  return createHash('sha256').update(readFileSync(join(root, relativePath))).digest('hex');
}

export const loadRegistry = () => JSON.parse(readFileSync(REGISTRY, 'utf8'));

const publishedUrls = {
  fr: 'https://neomundi.org/cgu',
  en: 'https://neomundi.org/en/terms-of-use',
};

function isCalendarDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
    && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

const activeEntry = (registry) => registry.versions.find((e) => e?.version === registry.version_active);

/** Vérifie que chaque empreinte du registre correspond à son fichier.
 *
 * Rend la liste des écarts. Un écart n'est pas forcément une faute : c'est le
 * signe qu'un texte a changé et qu'il faut créer une NOUVELLE version, pas
 * corriger l'empreinte de l'ancienne.
 */
export function verifyRegistry(registry = loadRegistry(), today = new Date().toISOString().slice(0, 10)) {
  if (!Array.isArray(registry?.versions) || !isCalendarDate(today)) {
    return [{ probleme: 'registre ou date de contrôle invalide' }];
  }
  const findings = [];
  const versions = new Set();
  const hashes = new Set();
  const active = activeEntry(registry);
  if (!active || active.acceptable !== true || active.statut !== 'publie') {
    findings.push({ probleme: 'version_active absente, inconnue ou non admissible' });
  }
  for (const entry of registry.versions) {
    const version = entry?.version;
    if (typeof version !== 'string' || !/^\d+\.\d+$/.test(version) || versions.has(version)) {
      findings.push({ version, probleme: 'numéro de version invalide ou dupliqué' });
      continue;
    }
    versions.add(version);
    if (entry.langue_faisant_foi !== 'fr' || Object.keys(entry.documents ?? {}).sort().join(',') !== 'en,fr') {
      findings.push({ version, probleme: 'documents FR et EN requis, français faisant foi' });
      continue;
    }
    if (entry.acceptable) {
      const date = entry.date_entree_en_vigueur;
      if (entry.statut !== 'publie' || !isCalendarDate(date) || date > today) {
        findings.push({ version, probleme: 'version non publiée ou date d’entrée en vigueur invalide ou future' });
      } else if (active && date > active.date_entree_en_vigueur) {
        findings.push({ version, probleme: 'version en vigueur plus récente que version_active' });
      }
    }
    for (const [langue, url] of Object.entries(publishedUrls)) {
      const document = entry.documents[langue];
      // Les fichiers 1.0 ont été publiés avant le versionnage des chemins.
      const prefix = version === '1.0' ? '' : `v${version}_`;
      const fichier = `legal/CGU_MCP_${prefix}${langue.toUpperCase()}.md`;
      if (document?.fichier !== fichier || (entry.acceptable && document.url_publiee !== url)) {
        findings.push({ version, langue, probleme: 'fichier ou URL de publication incorrect' });
        continue;
      }
      let actual;
      try {
        actual = fingerprint(fichier);
      } catch (error) {
        findings.push({ version, langue, fichier, probleme: 'fichier illisible', code: error.code });
        continue;
      }
      if (actual !== document.sha256) {
        findings.push({ version, langue, fichier, attendue: document.sha256, obtenue: actual });
      }
      if (hashes.has(actual)) {
        findings.push({ version, langue, probleme: 'texte déjà enregistré' });
      }
      hashes.add(actual);
    }
  }
  return findings;
}

/** Seul le pointeur explicite désigne le texte pour une nouvelle acceptation.
 * Les anciens indicateurs acceptable sont conservés à titre historique.
 */
export function acceptableVersion(registry = loadRegistry(), today) {
  return verifyRegistry(registry, today).length ? null : activeEntry(registry);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const registry = loadRegistry();
  if (process.argv.includes('--compute')) {
    for (const entry of registry.versions) {
      for (const [langue, document] of Object.entries(entry.documents)) {
        process.stdout.write(`${entry.version}  ${langue}  ${fingerprint(document.fichier)}  ${document.fichier}\n`);
      }
    }
  } else {
    const findings = verifyRegistry(registry);
    if (findings.length) {
      process.stderr.write(`ECART: ${findings.length} constat(s).\n`);
      for (const f of findings) process.stderr.write(`  ${JSON.stringify(f)}\n`);
      process.stderr.write('Aucune acceptation possible. Verifier le registre sans modifier les empreintes historiques.\n');
      process.exitCode = 1;
    } else {
      process.stdout.write(`OK: ${registry.versions.length} version(s), toutes les empreintes correspondent.\n`);
      process.stdout.write(`Version acceptable aujourd hui: ${registry.version_active}.\n`);
    }
  }
}
