import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

/** The value of an environment variable that a script cannot run without. */
export function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

/** A temporary folder, removed when disposed. */
export function temporaryFolder() {
  const path = mkdtempSync(join(tmpdir(), 'illustrations-'));
  return {
    path,
    [Symbol.dispose]: () => rmSync(path, { recursive: true, force: true }),
  };
}

/**
 * The illustrations container named by the STORAGE_ACCOUNT and CONTAINER environment variables,
 * accessed with `az`, which must be signed in.
 */
export function illustrationStorage() {
  const account = requiredEnv('STORAGE_ACCOUNT');
  const container = requiredEnv('CONTAINER');

  function az(...args: string[]): string {
    return execFileSync(
      'az',
      [
        ...args,
        '--account-name',
        account,
        '--auth-mode',
        'login',
        '--only-show-errors',
      ],
      { encoding: 'utf8', stdio: 'pipe' },
    );
  }

  /** The trimmed text of a blob in the container, or undefined if it does not exist. */
  function readBlob(name: string): string | undefined {
    const exists = az(
      'storage',
      'blob',
      'exists',
      '--container-name',
      container,
      '--name',
      name,
      '--query',
      'exists',
      '--output',
      'tsv',
    ).trim();
    if (exists !== 'true') return undefined;
    using folder = temporaryFolder();
    const file = join(folder.path, 'blob');
    az(
      'storage',
      'blob',
      'download',
      '--container-name',
      container,
      '--name',
      name,
      '--file',
      file,
      '--output',
      'none',
    );
    return readFileSync(file, 'utf8').trim();
  }

  return { account, container, az, readBlob };
}
