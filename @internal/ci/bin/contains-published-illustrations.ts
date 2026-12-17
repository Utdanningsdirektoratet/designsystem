#!/usr/bin/env -S pnpm tsx

/**
 * Determines whether an automatic deploy of the illustrations app may replace the published app:
 * only if HEAD contains the commit the published app was built from. Otherwise a push to
 * `release/latest` could replace artwork deployed manually from `main` with older artwork, and the
 * cleanup would then delete the newer artwork.
 *
 * The deploy writes that commit to the `published-commit` blob before it changes anything the
 * published app shows, starting with the live version's `metadata.json`.
 * Single-category runs publish no app and leave it alone.
 *
 * Reads from environment variables:
 *   STORAGE_ACCOUNT - the storage account, e.g. stdsillustrations
 *   CONTAINER       - the artwork container, e.g. illustrations
 *
 * Needs `az` signed in. Outputs "true" or "false" to stdout (no trailing newline), and diagnostic
 * info to stderr for CI logging.
 */

import { reportDecision } from '../src/ci-decision.js';
import { isAncestorOfHead } from '../src/git.js';
import { illustrationStorage } from '../src/illustration-storage.js';

const published = illustrationStorage().readBlob('published-commit');
if (published !== undefined && !/^[0-9a-f]{40}$/.test(published)) {
  throw new Error(`published-commit names no commit: "${published}"`);
}
const hasPublished = published !== undefined;
const containsPublished = hasPublished && isAncestorOfHead(published);
if (hasPublished) {
  process.stderr.write(`The published app was built from ${published}\n`);
}

reportDecision(
  {
    'Is there a published app with a known commit?': hasPublished,
    ...(hasPublished
      ? { 'Does HEAD contain that commit?': containsPublished }
      : {}),
  },
  'may this deploy replace the published app?',
  !hasPublished || containsPublished,
);
