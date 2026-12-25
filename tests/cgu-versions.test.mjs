// Le registre des versions de CGU doit rester vrai.
//
// Ce que ces tests protègent. Une acceptation enregistre l'EMPREINTE du texte
// accepté. Si le texte change sans que l'empreinte suive, deux choses cassent
// en même temps : on ne peut plus prouver ce qui a été accepté, et on risque
// d'opposer à quelqu'un un texte qu'il n'a jamais lu.
//
// La bonne réaction à un échec ici n'est donc JAMAIS de recopier l'empreinte
// obtenue dans le registre. C'est de créer une NOUVELLE version.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { acceptableVersion, fingerprint, loadRegistry, verifyRegistry } from '../scripts/cgu-fingerprint.mjs';

// La date de publication sert d'horloge de test, y compris sur une CI dans un autre fuseau.
const publication = '2026-12-25';

test('le registre désigne explicitement la 1.1 indépendamment de l’ordre des entrées', () => {
  const registry = loadRegistry();
  assert.deepEqual(verifyRegistry(registry, publication), []);
  assert.equal(registry.version_active, '1.1');
  for (const versions of [registry.versions, registry.versions.toReversed()]) {
    const active = acceptableVersion({ ...registry, versions }, publication);
    assert.equal(active.version, '1.1');
    assert.equal(active.date_entree_en_vigueur, publication);
  }
});

test('les acceptations 1.0 restent vérifiables avec les deux textes du 1er novembre', () => {
  const entry = loadRegistry().versions.find((e) => e.version === '1.0');
  assert.equal(entry.acceptable, true);
  assert.equal(entry.date_entree_en_vigueur, '2026-11-01');
  assert.equal(entry.documents.fr.sha256, '01e5191f5b0f55785a8c43cd86f3286164a55387b95b3d7a83bf330b7a79034d');
  assert.equal(entry.documents.en.sha256, '346de3fc524d0ac0c2efa17c12ab384b0e264ca0bbe7c5084cb079a294e4473d');
  const original = { version_active: '1.0', versions: [entry] };
  assert.equal(acceptableVersion(original, '2026-11-01'), entry);
});

test('les fichiers épinglés existent et sont les CGU', () => {
  for (const entry of loadRegistry().versions) {
    for (const [langue, document] of Object.entries(entry.documents)) {
      const texte = readFileSync(new URL('../' + document.fichier, import.meta.url), 'utf8');
      assert.match(document.fichier, /^legal\/CGU_MCP_(?:v\d+\.\d+_)?(FR|EN)\.md$/);
      assert.ok(texte.includes(`Version ${entry.version}`));
      assert.equal(fingerprint(document.fichier), document.sha256);
      // Le texte doit porter la clause qui justifie tout le reste.
      const invariant = langue === 'fr'
        ? /n'est pas une autorisation d'exécution/
        : /is not an execution permission/;
      assert.match(texte, invariant, `${document.fichier} doit conserver la clause centrale`);
    }
  }
});

test('une version acceptable est complètement décrite, ou elle ne l\'est pas', () => {
  // Le piège à éviter : marquer une version acceptable alors qu'on ne peut ni
  // la dater ni la retrouver en ligne. L'acceptation désignerait alors un
  // texte introuvable.
  for (const entry of loadRegistry().versions) {
    if (!entry.acceptable) continue;
    assert.ok(entry.date_entree_en_vigueur, `${entry.version} : date d'entrée en vigueur requise`);
    for (const [langue, document] of Object.entries(entry.documents)) {
      assert.ok(document.url_publiee, `${entry.version}/${langue} : url_publiee requise`);
      assert.match(document.url_publiee, /^https:\/\//);
    }
    assert.ok(entry.langue_faisant_foi, `${entry.version} : langue faisant foi requise`);
  }
});

test('avant la date d’effet, aucune bascule anticipée ni retour implicite à la 1.0', () => {
  assert.equal(acceptableVersion(loadRegistry(), '2026-12-24'), null);
});

test('le contrôle refuse un registre incohérent et n’offre aucune version de repli', () => {
  const cases = {
    'pointeur absent': (r) => { delete r.version_active; },
    'version inconnue': (r) => { r.version_active = '2.0'; },
    'version dépassée': (r) => { r.version_active = '1.0'; },
    'numéro dupliqué': (r, v) => { r.versions.push(structuredClone(v)); },
    'projet': (r, v) => { v.statut = 'projet'; },
    'version désactivée': (r, v) => { v.acceptable = false; },
    'date impossible': (r, v) => { v.date_entree_en_vigueur = '2026-02-29'; },
    'date absente': (r, v) => { delete v.date_entree_en_vigueur; },
    'langue absente': (r, v) => { delete v.documents.en; },
    'même texte': (r, v) => { v.documents.en = v.documents.fr; },
    'lien erroné': (r, v) => { v.documents.fr.url_publiee = v.documents.en.url_publiee; },
    'empreinte active altérée': (r, v) => { v.documents.fr.sha256 = '0'.repeat(64); },
    'historique altéré': (r) => { r.versions.find((e) => e.version === '1.0').documents.en.sha256 = '0'.repeat(64); },
  };
  for (const [label, change] of Object.entries(cases)) {
    const registry = loadRegistry();
    change(registry, registry.versions.find((entry) => entry.version === '1.1'));
    assert.ok(verifyRegistry(registry, publication).length > 0, label);
    assert.equal(acceptableVersion(registry, publication), null, label);
  }
});

test('les versions sont uniques et les empreintes distinctes', () => {
  const registry = loadRegistry();
  const versions = registry.versions.map((e) => e.version);
  assert.equal(new Set(versions).size, versions.length, 'deux entrées portent le même numéro de version');
  const empreintes = registry.versions.flatMap((e) => Object.values(e.documents).map((d) => d.sha256));
  assert.equal(new Set(empreintes).size, empreintes.length, 'deux documents partagent une empreinte');
  for (const h of empreintes) assert.match(h, /^[0-9a-f]{64}$/);
});
