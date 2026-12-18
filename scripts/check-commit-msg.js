// Enforces Conventional Commits (https://www.conventionalcommits.org) on the commit subject.
import { readFileSync } from 'node:fs';

const file = process.argv[2];
if (!file) {
  console.error('usage: check-commit-msg.js <commit-msg-file>');
  process.exit(2);
}

const subject = readFileSync(file, 'utf8').split('\n')[0]?.trim() ?? '';
const pattern =
  /^(feat|fix|perf|refactor|style|test|docs|build|ci|chore|revert)(\([a-z0-9-]+\))?!?: \S.{0,99}$/;

if (subject.startsWith('Merge ') || subject.startsWith('Revert "') || pattern.test(subject)) {
  process.exit(0);
}

console.error(`✖ Commit subject does not follow Conventional Commits:\n\n  ${subject}\n`);
console.error(
  '  Expected: <type>(<optional-scope>): <summary>   e.g. "feat(player): add subtitle toggle"',
);
console.error('  Types:    feat fix perf refactor style test docs build ci chore revert\n');
process.exit(1);
