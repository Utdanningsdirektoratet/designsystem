import { execFileSync } from 'node:child_process';

/** Runs git and returns its output without the trailing newline. */
export function git(args: string[]): string {
  return execFileSync('git', args, { encoding: 'utf8', stdio: 'pipe' }).trim();
}

/**
 * Runs a git command that answers a yes/no question with its exit code: 0 for
 * yes, 1 for no. Throws if git fails in any other way.
 */
export function gitAnswers(args: string[]): boolean {
  try {
    git(args);
    return true;
  } catch (error) {
    if (error instanceof Error && 'status' in error && error.status === 1) {
      return false;
    }
    throw error;
  }
}

/** Whether the commit is in the local clone and is HEAD or an ancestor of it. */
export function isAncestorOfHead(sha: string): boolean {
  // rev-parse exits 1 without a message if the commit is missing, and
  // merge-base exits 1 if it is not an ancestor.
  return (
    gitAnswers(['rev-parse', '--verify', '--quiet', `${sha}^{commit}`]) &&
    gitAnswers(['merge-base', '--is-ancestor', sha, 'HEAD'])
  );
}
