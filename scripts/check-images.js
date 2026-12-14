import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceFiles = [
  path.join(root, "index.html"),
  ...listFiles(path.join(root, "src")).filter((file) => /\.(?:html|js|jsx|ts|tsx|css)$/i.test(file)),
];
const imageExtensions = new Set([".avif", ".bmp", ".gif", ".ico", ".jpg", ".jpeg", ".png", ".svg", ".webp"]);
const references = [];
const referencePattern = /\b(?:src|href|image)\s*(?:=|:)\s*["'`]([^"'`]+)["'`]|url\(\s*["']?([^)"']+)["']?\s*\)/g;

for (const file of sourceFiles) {
  const contents = fs.readFileSync(file, "utf8");
  for (const match of contents.matchAll(referencePattern)) {
    const url = (match[1] || match[2]).trim();
    const pathname = url.split(/[?#]/, 1)[0];
    if (!pathname.startsWith("/") || !imageExtensions.has(path.extname(decodeURIComponent(pathname)).toLowerCase())) continue;
    references.push({ file, url, pathname: decodeURIComponent(pathname) });
  }
}

const failures = [];
for (const reference of references) {
  const relativePath = reference.pathname.replace(/^\/+/, "").split("/");
  let currentPath = path.join(root, "public");

  for (const segment of relativePath) {
    if (!fs.existsSync(currentPath) || !fs.statSync(currentPath).isDirectory()) {
      failures.push(`${relativePath.join("/")} (missing directory)`);
      break;
    }

    const exactName = fs.readdirSync(currentPath).find((name) => name === segment);
    if (!exactName) {
      failures.push(`${relativePath.join("/")} (missing or wrong case at ${segment})`);
      break;
    }
    currentPath = path.join(currentPath, exactName);
  }

  if (!fs.existsSync(currentPath) || !fs.statSync(currentPath).isFile()) {
    if (!failures.some((failure) => failure.startsWith(relativePath.join("/")))) {
      failures.push(`${relativePath.join("/")} (not a file)`);
    }
    continue;
  }

  const bytes = fs.readFileSync(currentPath);
  if (!hasExpectedSignature(path.extname(currentPath).toLowerCase(), bytes)) {
    failures.push(`${relativePath.join("/")} (file content does not match its extension)`);
  }
}

if (failures.length) {
  console.error(`Image audit failed (${references.length} references):`);
  for (const failure of [...new Set(failures)]) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Image audit passed: ${references.length} references, ${new Set(references.map(({ pathname }) => pathname)).size} unique files; exact case and file signatures verified.`);
}

function listFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? listFiles(file) : [file];
  });
}

function hasExpectedSignature(extension, bytes) {
  if (extension === ".png") return bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (extension === ".jpg" || extension === ".jpeg") return bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  if (extension === ".gif") return bytes.subarray(0, 3).toString("ascii") === "GIF";
  if (extension === ".webp") return bytes.subarray(0, 4).toString("ascii") === "RIFF" && bytes.subarray(8, 12).toString("ascii") === "WEBP";
  if (extension === ".ico") return bytes[0] === 0 && bytes[1] === 0 && bytes[2] === 1 && bytes[3] === 0;
  if (extension === ".bmp") return bytes.subarray(0, 2).toString("ascii") === "BM";
  if (extension === ".avif") return bytes.subarray(4, 12).toString("ascii").includes("ftyp");
  if (extension === ".svg") return bytes.toString("utf8", 0, Math.min(bytes.length, 512)).includes("<svg");
  return false;
}
