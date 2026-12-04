import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { generateClubAssets } from '../data/generate-club-assets.js';

describe('generateClubAssets', () => {
  const tmpDirs = [];

  afterEach(() => {
    while (tmpDirs.length) {
      fs.rmSync(tmpDirs.pop(), { recursive: true, force: true });
    }
  });

  test('uses cached crest bundles without network discovery', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'club-assets-test-'));
    tmpDirs.push(tmpDir);
    const inputFile = path.join(tmpDir, 'club-metadata.json');
    const outputFile = path.join(tmpDir, 'club-metadata-output.json');
    const reviewOutputFile = path.join(tmpDir, 'club-assets-review.json');
    const cacheFile = path.join(tmpDir, 'club-assets-cache.json');

    fs.writeFileSync(
      inputFile,
      JSON.stringify({
        clubs: {
          'example fc': {
            clubId: 'example-fc',
            canonicalName: 'Example FC',
            derived: {
              aliases: ['Example FC'],
            },
          },
        },
      })
    );
    fs.writeFileSync(
      cacheFile,
      JSON.stringify({
        clubs: {
          'example fc': {
            crest: {
              preferred: 'wikipedia-pageimage-free:Example_FC_crest.svg',
              status: 'usable',
              candidates: [
                {
                  assetId: 'wikipedia-pageimage-free:Example_FC_crest.svg',
                  kind: 'crest',
                  status: 'usable',
                  source: 'wikipedia-pageimage-free',
                  imageUrl: 'https://upload.wikimedia.org/example.svg',
                  fileTitle: 'File:Example FC crest.svg',
                  license: {
                    shortName: 'PD',
                    usageTerms: 'Public domain',
                    copyrighted: false,
                  },
                  verification: {
                    identityMatch: 'strong',
                    licenseCheck: 'pass',
                    httpCheck: 'pass',
                    needsManualReview: false,
                  },
                },
              ],
            },
          },
        },
      })
    );

    const result = await generateClubAssets({
      input: inputFile,
      output: outputFile,
      reviewOutput: reviewOutputFile,
      cache: cacheFile,
      requestDelayMs: 0,
      cwd: tmpDir,
    });

    const output = JSON.parse(fs.readFileSync(outputFile, 'utf8'));
    const review = JSON.parse(fs.readFileSync(reviewOutputFile, 'utf8'));

    expect(output.metadata.sourceFiles).toEqual(['club-metadata.json']);
    expect(output.metadata.buildOptions.input).toBe('club-metadata.json');
    expect(result.processedClubCount).toBe(1);
    expect(output.clubs['example fc'].assets.crest).toMatchObject({
      preferred: 'wikipedia-pageimage-free:Example_FC_crest.svg',
      status: 'usable',
    });
    expect(review.issueCount).toBe(0);
  });

  test('can target selected club keys from cache', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'club-assets-test-'));
    tmpDirs.push(tmpDir);
    const inputFile = path.join(tmpDir, 'club-metadata.json');
    const outputFile = path.join(tmpDir, 'club-metadata-output.json');
    const reviewOutputFile = path.join(tmpDir, 'club-assets-review.json');
    const cacheFile = path.join(tmpDir, 'club-assets-cache.json');

    fs.writeFileSync(
      inputFile,
      JSON.stringify({
        clubs: {
          'example fc': {
            clubId: 'example-fc',
            canonicalName: 'Example FC',
          },
          'other fc': {
            clubId: 'other-fc',
            canonicalName: 'Other FC',
          },
        },
      })
    );
    fs.writeFileSync(
      cacheFile,
      JSON.stringify({
        clubs: {
          'example fc': {
            crest: {
              status: 'needs-more-research',
            },
          },
        },
      })
    );

    const result = await generateClubAssets({
      input: inputFile,
      output: outputFile,
      reviewOutput: reviewOutputFile,
      cache: cacheFile,
      clubKeys: ['example fc'],
      requestDelayMs: 0,
      cwd: process.cwd(),
    });
    const output = JSON.parse(fs.readFileSync(outputFile, 'utf8'));
    const review = JSON.parse(fs.readFileSync(reviewOutputFile, 'utf8'));

    expect(result.processedClubCount).toBe(1);
    expect(output.clubs['example fc'].assets.crest.status).toBe('needs-more-research');
    expect(output.clubs['other fc'].assets).toBeUndefined();
    expect(review.clubCount).toBe(1);
  });

  test('adds curated candidates while reclassifying cached unresolved clubs', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'club-assets-test-'));
    tmpDirs.push(tmpDir);
    const inputFile = path.join(tmpDir, 'club-metadata.json');
    const outputFile = path.join(tmpDir, 'club-metadata-output.json');
    const reviewOutputFile = path.join(tmpDir, 'club-assets-review.json');
    const cacheFile = path.join(tmpDir, 'club-assets-cache.json');

    fs.writeFileSync(
      inputFile,
      JSON.stringify({
        clubs: {
          'trowbridge town': {
            clubId: 'trowbridge-town',
            canonicalName: 'Trowbridge Town',
          },
        },
      })
    );
    fs.writeFileSync(
      cacheFile,
      JSON.stringify({
        clubs: {
          'trowbridge town': {
            crest: {
              status: 'needs-more-research',
            },
          },
        },
      })
    );

    await generateClubAssets({
      input: inputFile,
      output: outputFile,
      reviewOutput: reviewOutputFile,
      cache: cacheFile,
      requestDelayMs: 0,
      cwd: process.cwd(),
    });

    const output = JSON.parse(fs.readFileSync(outputFile, 'utf8'));
    const review = JSON.parse(fs.readFileSync(reviewOutputFile, 'utf8'));
    const crest = output.clubs['trowbridge town'].assets.crest;

    expect(crest).toMatchObject({
      status: 'restricted',
      candidates: [
        expect.objectContaining({
          assetId: 'official-site-logo:OfficialSite:Trowbridge Town logo',
          source: 'official-site-logo',
        }),
      ],
    });
    expect(review.issues).toEqual([
      expect.objectContaining({
        type: 'club-asset-license-restricted',
        clubKey: 'trowbridge town',
      }),
    ]);
  });

  test('adds generated placeholders for curated researched-no-source crests', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'club-assets-test-'));
    tmpDirs.push(tmpDir);
    const inputFile = path.join(tmpDir, 'club-metadata.json');
    const outputFile = path.join(tmpDir, 'club-metadata-output.json');
    const reviewOutputFile = path.join(tmpDir, 'club-assets-review.json');
    const cacheFile = path.join(tmpDir, 'club-assets-cache.json');

    fs.writeFileSync(
      inputFile,
      JSON.stringify({
        clubs: {
          'sunderland albion': {
            clubId: 'sunderland-albion',
            canonicalName: 'Sunderland Albion',
          },
        },
      })
    );
    fs.writeFileSync(
      cacheFile,
      JSON.stringify({
        clubs: {
          'sunderland albion': {
            crest: {
              status: 'needs-more-research',
            },
          },
        },
      })
    );

    await generateClubAssets({
      input: inputFile,
      output: outputFile,
      reviewOutput: reviewOutputFile,
      cache: cacheFile,
      requestDelayMs: 0,
      cwd: process.cwd(),
    });

    const output = JSON.parse(fs.readFileSync(outputFile, 'utf8'));
    const review = JSON.parse(fs.readFileSync(reviewOutputFile, 'utf8'));
    const crest = output.clubs['sunderland albion'].assets.crest;

    expect(crest).toMatchObject({
      preferred: 'generated-placeholder:Generated:sunderland-albion-placeholder-crest.svg',
      status: 'placeholder',
    });
    expect(crest.candidates[0]).toMatchObject({
      status: 'placeholder',
      source: 'generated-placeholder',
      placeholder: true,
      colors: [
        { role: 'primary', hex: '#000066' },
        { role: 'secondary', hex: '#FFFFFF' },
      ],
    });
    expect(review.issueCount).toBe(0);
  });

  test('drops stale cached generated placeholders for non-curated clubs', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'club-assets-test-'));
    tmpDirs.push(tmpDir);
    const inputFile = path.join(tmpDir, 'club-metadata.json');
    const outputFile = path.join(tmpDir, 'club-metadata-output.json');
    const reviewOutputFile = path.join(tmpDir, 'club-assets-review.json');
    const cacheFile = path.join(tmpDir, 'club-assets-cache.json');

    fs.writeFileSync(
      inputFile,
      JSON.stringify({
        clubs: {
          'uncurated fc': {
            clubId: 'uncurated-fc',
            canonicalName: 'Uncurated FC',
          },
        },
      })
    );
    fs.writeFileSync(
      cacheFile,
      JSON.stringify({
        clubs: {
          'uncurated fc': {
            crest: {
              preferred: 'generated-placeholder:Generated:uncurated-fc-placeholder-crest.svg',
              status: 'placeholder',
              candidates: [
                {
                  assetId: 'generated-placeholder:Generated:uncurated-fc-placeholder-crest.svg',
                  kind: 'crest',
                  status: 'placeholder',
                  source: 'generated-placeholder',
                  placeholder: true,
                  imageUrl: 'data:image/svg+xml,%3Csvg%3E%3C%2Fsvg%3E',
                  fileTitle: 'Generated:uncurated-fc-placeholder-crest.svg',
                  license: {
                    shortName: 'CC0-1.0',
                    usageTerms: 'Creative Commons Zero v1.0 Universal',
                    copyrighted: false,
                  },
                },
              ],
            },
          },
        },
      })
    );

    await generateClubAssets({
      input: inputFile,
      output: outputFile,
      reviewOutput: reviewOutputFile,
      cache: cacheFile,
      requestDelayMs: 0,
      cwd: process.cwd(),
    });

    const output = JSON.parse(fs.readFileSync(outputFile, 'utf8'));
    const review = JSON.parse(fs.readFileSync(reviewOutputFile, 'utf8'));

    expect(output.clubs['uncurated fc'].assets.crest).toEqual({
      status: 'needs-more-research',
    });
    expect(review.issues).toEqual([
      expect.objectContaining({
        type: 'club-asset-needs-more-research',
        clubKey: 'uncurated fc',
      }),
    ]);
  });

  test('filters rejected cached candidates and marks unresolved clubs for more research', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'club-assets-test-'));
    tmpDirs.push(tmpDir);
    const inputFile = path.join(tmpDir, 'club-metadata.json');
    const outputFile = path.join(tmpDir, 'club-metadata-output.json');
    const reviewOutputFile = path.join(tmpDir, 'club-assets-review.json');
    const cacheFile = path.join(tmpDir, 'club-assets-cache.json');

    fs.writeFileSync(
      inputFile,
      JSON.stringify({
        clubs: {
          accrington: {
            clubId: 'accrington',
            canonicalName: 'Accrington',
          },
        },
      })
    );
    fs.writeFileSync(
      cacheFile,
      JSON.stringify({
        clubs: {
          accrington: {
            crest: {
              preferred: 'wikipedia-pageimage-free:Crown_Ground_sign-geograph-1761360.jpg',
              status: 'needs-review',
              candidates: [
                {
                  assetId: 'wikipedia-pageimage-free:Crown_Ground_sign-geograph-1761360.jpg',
                  kind: 'crest',
                  status: 'needs-review',
                  source: 'wikipedia-pageimage-free',
                  imageUrl:
                    'https://upload.wikimedia.org/wikipedia/commons/9/9a/Crown_Ground_sign-geograph-1761360.jpg',
                  fileTitle: 'File:Crown Ground sign-geograph-1761360.jpg',
                  license: {
                    shortName: 'CC BY-SA 2.0',
                    usageTerms: 'Creative Commons Attribution-Share Alike 2.0',
                    copyrighted: true,
                  },
                },
              ],
            },
          },
        },
      })
    );

    await generateClubAssets({
      input: inputFile,
      output: outputFile,
      reviewOutput: reviewOutputFile,
      cache: cacheFile,
      requestDelayMs: 0,
      cwd: process.cwd(),
    });

    const output = JSON.parse(fs.readFileSync(outputFile, 'utf8'));
    const review = JSON.parse(fs.readFileSync(reviewOutputFile, 'utf8'));

    expect(output.clubs.accrington.assets.crest).toEqual({ status: 'needs-more-research' });
    expect(review.issues).toEqual([
      expect.objectContaining({
        type: 'club-asset-needs-more-research',
        clubKey: 'accrington',
      }),
    ]);
  });

  test('reclassifies cached crest bundles with current verification rules', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'club-assets-test-'));
    tmpDirs.push(tmpDir);
    const inputFile = path.join(tmpDir, 'club-metadata.json');
    const outputFile = path.join(tmpDir, 'club-metadata-output.json');
    const reviewOutputFile = path.join(tmpDir, 'club-assets-review.json');
    const cacheFile = path.join(tmpDir, 'club-assets-cache.json');

    fs.writeFileSync(
      inputFile,
      JSON.stringify({
        clubs: {
          'example fc': {
            clubId: 'example-fc',
            canonicalName: 'Example FC',
            derived: {
              aliases: ['Example FC'],
            },
          },
        },
      })
    );
    fs.writeFileSync(
      cacheFile,
      JSON.stringify({
        clubs: {
          'example fc': {
            crest: {
              preferred: 'wikipedia-pageimage-free:Example_FC_match.jpg',
              status: 'usable',
              candidates: [
                {
                  assetId: 'wikipedia-pageimage-free:Example_FC_match.jpg',
                  kind: 'crest',
                  status: 'usable',
                  source: 'wikipedia-pageimage-free',
                  imageUrl: 'https://upload.wikimedia.org/example.jpg',
                  fileTitle: 'File:Example FC match.jpg',
                  license: {
                    shortName: 'CC BY-SA 4.0',
                    usageTerms: 'Creative Commons Attribution-Share Alike 4.0',
                    copyrighted: true,
                  },
                  verification: {
                    identityMatch: 'possible',
                    licenseCheck: 'pass',
                    httpCheck: 'pass',
                    needsManualReview: false,
                  },
                },
              ],
            },
          },
        },
      })
    );

    await generateClubAssets({
      input: inputFile,
      output: outputFile,
      reviewOutput: reviewOutputFile,
      cache: cacheFile,
      requestDelayMs: 0,
      cwd: process.cwd(),
    });

    const output = JSON.parse(fs.readFileSync(outputFile, 'utf8'));
    const review = JSON.parse(fs.readFileSync(reviewOutputFile, 'utf8'));
    const crest = output.clubs['example fc'].assets.crest;

    expect(crest).not.toHaveProperty('preferred');
    expect(crest.status).toBe('needs-review');
    expect(crest.candidates[0].verification.reviewReasons).toContain('non-crest-filename');
    expect(review.issueCounts).toMatchObject({
      'club-asset-non-crest-candidate': 1,
    });
  });
});
