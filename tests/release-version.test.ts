import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { describe, expect, it } from "vitest";

const script = resolve("scripts/check-version.mjs");
const check = (version: string, top = version, root = version, args: string[] = []) => {
  const cwd = mkdtempSync(join(tmpdir(), "pv-version-"));
  try {
    writeFileSync(join(cwd, "package.json"), JSON.stringify({ version }));
    writeFileSync(join(cwd, "package-lock.json"), JSON.stringify({ version: top, packages: { "": { version: root } } }));
    return spawnSync(process.execPath, [script, ...args], { cwd, encoding: "utf8" });
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
};

describe("release version validation", () => {
  it.each(["1.1.0", "1.2.0-rc.1", "2.0.0-beta.0+build.7"])("accepts matching metadata and tag for %s", (version) => {
    expect(check(version, version, version, ["--tag", `v${version}`]).status).toBe(0);
  });

  it("checks package metadata without requiring a release tag", () => {
    expect(check("1.1.0").status).toBe(0);
  });

  it("rejects a stale lockfile top-level version", () => {
    const result = check("1.1.0", "1.0.0");
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("package-lock.json version");
  });

  it("rejects a stale lockfile root package version", () => {
    const result = check("1.1.0", "1.1.0", "1.0.0");
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('packages[""].version');
  });

  it.each(["v1.0.0", "v1.1.0-rc.1", "1.1.0"])("rejects mismatched tag %s", (tag) => {
    const result = check("1.1.0", "1.1.0", "1.1.0", ["--tag", tag]);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("does not match");
  });

  it.each(["01.1.0", "1.1", "1.1.0-rc.01", "v1.1.0"])("rejects invalid package version %s", (version) => {
    expect(check(version).status).toBe(1);
  });

  it.each([["--tag"], ["--tag", ""], ["--unknown", "v1.1.0"]])("rejects invalid arguments %j", (...args) => {
    expect(check("1.1.0", "1.1.0", "1.1.0", args).status).toBe(1);
  });
});
