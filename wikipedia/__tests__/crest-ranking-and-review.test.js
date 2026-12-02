import {
  buildClubAssetBundle,
  buildClubAssetReviewIssues,
  classifyClubAssetCandidate,
  classifyAssetIdentity,
} from '../data/assets/club-assets.js';

const club = { canonicalName: 'Alder Bridge', clubId: 'alder-bridge' };
const file = (assetId, source, status, fileTitle) => ({
  assetId,
  source,
  status,
  fileTitle,
  imageUrl: 'https://example.org/' + assetId,
});

test('puts usable artwork first, then restricted backups in source order, then failed URLs', () => {
  const assets = [
    file('failed', 'wikidata-logo', 'failed', 'File:Broken.svg'),
    file('logo', 'thesportsdb-logo', 'restricted', 'Team logo'),
    file('image', 'wikidata-image', 'restricted', 'File:Picture.svg'),
    file('official', 'official-site-logo', 'restricted', 'Site logo'),
    file('arms', 'wikidata-coat-of-arms', 'restricted', 'File:Arms.svg'),
    file('curated', 'curated-wikimedia-logo', 'usable', 'File:Mark.svg'),
    file('badge', 'thesportsdb-badge', 'restricted', 'Team badge'),
  ];
  const bundle = buildClubAssetBundle(assets, { limit: 6 });
  expect(bundle.preferred).toBe('curated');
  expect(bundle.candidates.map((c) => c.assetId)).toEqual([
    'curated',
    'arms',
    'official',
    'badge',
    'logo',
    'image',
  ]);
});

test('breaks ties within a source by crest filename and then stable identifier', () => {
  const assets = ['mark', 'z-crest', 'a-crest'].map((id) =>
    file(id, 'wikidata-logo', 'usable', id + '.svg')
  );
  for (const order of [assets, [...assets].reverse()]) {
    const bundle = buildClubAssetBundle(order, { limit: 2 });
    expect(bundle.candidates.map((c) => c.assetId)).toEqual(['a-crest', 'z-crest']);
  }
});

test.each([
  ['File:Bridge Alder badge.svg', 'strong'],
  ['File:Bridge Alder.svg', 'possible'],
  ['File:Alder crest.svg', 'possible'],
  ['', 'weak'],
])('evaluates partial identity evidence for %s', (fileTitle, expected) => {
  expect(classifyAssetIdentity({ source: 'wikidata-image', fileTitle }, club)).toBe(expected);
});

test('missing URLs and unknown licenses remain visible in the review report', () => {
  const candidate = classifyClubAssetCandidate(
    { assetId: 'no-url', fileTitle: 'File:Alder Bridge badge.svg', source: 'wikidata-image' },
    club
  );
  expect(candidate).toMatchObject({
    status: 'failed',
    verification: {
      licenseCheck: 'unknown',
      reviewReasons: expect.arrayContaining(['license-unknown', 'image-url-missing']),
    },
  });
  const copyrighted = classifyClubAssetCandidate(
    { ...candidate, imageUrl: 'https://example.org/badge', license: { copyrighted: true } },
    club
  );
  expect(copyrighted.status).toBe('restricted');
  expect(
    buildClubAssetReviewIssues('alder', club, buildClubAssetBundle([candidate]))
  ).toContainEqual(expect.objectContaining({ type: 'club-asset-url-failed', assetId: 'no-url' }));
});
