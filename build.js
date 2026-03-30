const fs = require("fs");
const path = require("path");

const rootDir = __dirname;
const sourceDir = path.join(rootDir, "src");
const buildDir = path.join(rootDir, "build");

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function copyRecursive(source, target) {
  const stats = fs.statSync(source);

  if (stats.isDirectory()) {
    ensureDir(target);

    for (const entry of fs.readdirSync(source)) {
      copyRecursive(path.join(source, entry), path.join(target, entry));
    }

    return;
  }

  ensureDir(path.dirname(target));
  fs.copyFileSync(source, target);
}

fs.rmSync(buildDir, { recursive: true, force: true });
ensureDir(buildDir);
copyRecursive(sourceDir, buildDir);

console.log("Frontend build created in ./build");
