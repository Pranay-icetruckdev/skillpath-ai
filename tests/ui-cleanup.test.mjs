import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function collectFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectFiles(fullPath));
    } else if (/\.(js|jsx|mjs|ts|tsx|css|svg)$/.test(entry.name)) {
      files.push(fullPath);
    }
  }
  return files;
}

test("all Gemini sparkle stars (Sparkles) are removed from src and public", () => {
  const files = [
    ...collectFiles(path.join(ROOT, "src")),
    ...collectFiles(path.join(ROOT, "public")),
  ];

  const offenders = [];
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    if (/\bSparkles\b/.test(content)) {
      offenders.push(path.relative(ROOT, file));
    }
  }

  assert.deepEqual(
    offenders,
    [],
    `Found Sparkles icon references in: ${offenders.join(", ")}`
  );
});

test("button components do not apply glowing primary shadow", () => {
  const buttonTargets = [
    "src/components/ui/Button.jsx",
    "src/app/dashboard/create/page.js",
    "src/components/layout/MobileNav.jsx",
    "src/components/create/StepIndicator.jsx",
    "src/components/create/GeneratingAnimation.jsx",
  ];

  const offenders = [];
  for (const relPath of buttonTargets) {
    const content = fs.readFileSync(path.join(ROOT, relPath), "utf8");
    if (content.includes("shadow-[var(--shadow-glow-primary)]")) {
      offenders.push(relPath);
    }
  }

  assert.deepEqual(
    offenders,
    [],
    `Found button glow shadow in: ${offenders.join(", ")}`
  );
});
