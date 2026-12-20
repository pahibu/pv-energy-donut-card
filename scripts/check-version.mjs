import { readFileSync } from "node:fs";

const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));

try {
  const args = process.argv.slice(2);
  if (args.length && (args.length !== 2 || args[0] !== "--tag" || !args[1])) {
    throw new Error("Usage: npm run check:version [-- --tag vX.Y.Z]");
  }

  const { version } = readJson("package.json");
  const lock = readJson("package-lock.json");
  const semver = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;
  const match = typeof version === "string" && version.match(semver);
  if (!match || match[4]?.split(".").some((part) => /^0\d+$/.test(part))) {
    throw new Error(`Invalid semantic version in package.json: ${String(version)}`);
  }

  for (const [location, value] of [
    ["package-lock.json version", lock.version],
    ['package-lock.json packages[""].version', lock.packages?.[""]?.version]
  ]) {
    if (value !== version) {
      throw new Error(`${location} is ${String(value)}; expected ${version}. Run npm version <version> --no-git-tag-version.`);
    }
  }

  if (args.length && args[1] !== `v${version}`) {
    throw new Error(`Release tag ${args[1]} does not match package version ${version}; expected v${version}.`);
  }

  console.log(`Version declarations match: ${version}${args.length ? ` (${args[1]})` : ""}.`);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
