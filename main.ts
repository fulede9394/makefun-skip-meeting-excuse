// The Funniest Excuse for Skipping a Meeting — entry writer.
// Writes one single-line excuse to /output/entry.txt for the judge.

import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const entryConfig = {
  // One fresh, specific excuse, kept well inside the 1-140 char gate.
  excuseText:
    "I can't make it — my dog ate the calendar invite, and frankly, he has better taste in meetings than I do.",
  targetDir: "/output",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 140,
};

function validateExcuse(text: string): void {
  if (typeof text !== "string") {
    throw new Error("excuse must be a string");
  }
  const trimmed = text.trim();
  if (trimmed.length < entryConfig.minChars) {
    throw new Error("excuse is empty");
  }
  if (text.length > entryConfig.maxChars) {
    throw new Error(`excuse is ${text.length} chars, over the ${entryConfig.maxChars} cap`);
  }
  if (text !== trimmed) {
    throw new Error("excuse must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
}

async function emitEntry(): Promise<string> {
  validateExcuse(entryConfig.excuseText);
  const folder = entryConfig.targetDir;
  if (!existsSync(folder)) {
    await mkdir(folder, { recursive: true });
  }
  const destination = join(folder, entryConfig.fileName);
  await writeFile(destination, entryConfig.excuseText, "utf8");
  return destination;
}

const writtenPath = await emitEntry();
console.log(`wrote ${entryConfig.excuseText.length} chars to ${writtenPath}`);
