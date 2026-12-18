import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function readText(relPath) {
  return readFileSync(path.join(root, relPath), "utf8");
}

test("paseo-plugin.json matches registry requirements", () => {
  const manifest = JSON.parse(readText("paseo-plugin.json"));
  assert.equal(manifest.id, "roder");
  assert.equal(manifest.name, "Roder");
  assert.equal(typeof manifest.description, "string");
  assert.ok(manifest.description.length > 0);
  assert.equal("$comment" in manifest, false);
  assert.equal("build" in manifest, false);
  assert.equal(manifest.icon, "assets/icon.png");
  assert.ok(existsSync(path.join(root, manifest.icon)), "manifest icon PNG must exist");
  assert.deepEqual(manifest.requirements, { paseo: ">=0.21.0" });
  assert.equal(typeof manifest.translations?.["zh-CN"]?.name, "string");
  assert.equal(typeof manifest.translations?.["zh-CN"]?.description, "string");
});

test("icon.svg uses monochrome currentColor and valid viewBox", () => {
  const svg = readText("icon.svg");
  assert.match(svg, /<svg\b/);
  assert.match(svg, /\bviewBox="[^"]+"/);
  assert.match(svg, /\bfill="currentColor"/);
  assert.doesNotMatch(svg, /\bfill="#/);
});

test("package.json has no runtime dependencies and lists required package files", () => {
  const pkg = JSON.parse(readText("package.json"));
  assert.equal("dependencies" in pkg, false);
  assert.ok(Array.isArray(pkg.files));
  for (const required of [
    "paseo-plugin.json",
    "OVERVIEW.md",
    "OVERVIEW.*.md",
    "icon.svg",
    "assets/",
    "index.server.ts",
    "server/",
  ]) {
    assert.ok(pkg.files.includes(required), `package.json files missing ${required}`);
  }
  for (const entry of pkg.files) {
    if (!entry.includes("*")) {
      assert.ok(existsSync(path.join(root, entry)), `package.json files entry missing on disk: ${entry}`);
    }
  }
});

test("OVERVIEW files avoid forbidden publication strings", () => {
  const forbidden = ["paseo plugin add", "paseo plugin install", "npm install", "npm i", "—"];
  for (const file of ["OVERVIEW.md", "OVERVIEW.zh-CN.md"]) {
    const content = readText(file);
    assert.ok(content.trim().length > 0, `${file} must not be empty`);
    for (const token of forbidden) {
      assert.equal(
        content.toLowerCase().includes(token),
        false,
        `${file} must not contain "${token}"`,
      );
    }
  }
});

test("server modules only import Paseo server SDK and relative server files", () => {
  for (const file of ["index.server.ts", "server/provider.ts"]) {
    const source = readText(file);
    const imports = [...source.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
    for (const target of imports) {
      const allowed =
        target.startsWith("@getpaseo/plugin/server") || target.startsWith("./server/");
      assert.ok(allowed, `${file} has unexpected import "${target}"`);
      assert.equal(target.startsWith("node:"), false, `${file} must not import "${target}"`);
      assert.equal(target.includes("/client"), false, `${file} must not import client "${target}"`);
    }
  }
});
