import { readFileSync } from "node:fs";

const SUBJECT =
  /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([\w-]+\))?!?: \S/;
const GENERATED_BY_GIT = /^(Merge |Revert |fixup! |squash! )/;
const MAX_SUBJECT = 72;

export function commitMessageErrors(message: string): string[] {
  const lines = message.split("\n").filter((line) => !line.startsWith("#"));
  const subject = lines[0] ?? "";
  if (GENERATED_BY_GIT.test(subject)) return [];

  const errors: string[] = [];
  if (!SUBJECT.test(subject))
    errors.push("La première ligne doit suivre « type(portée): résumé ».");
  if (subject.length > MAX_SUBJECT)
    errors.push(`La première ligne dépasse ${MAX_SUBJECT} caractères.`);
  if (subject.endsWith(".")) errors.push("La première ligne ne finit pas par un point.");
  if (lines.some((line) => line.startsWith("Co-Authored-By:")))
    errors.push("Pas de ligne « Co-Authored-By ».");
  return errors;
}

if (import.meta.main) {
  const path = process.argv[2];
  if (path === undefined) throw new Error("usage : check-commit-msg.ts <fichier>");
  const errors = commitMessageErrors(readFileSync(path, "utf8"));
  if (errors.length > 0) {
    process.stderr.write(`${errors.join("\n")}\n`);
    process.exitCode = 1;
  }
}
