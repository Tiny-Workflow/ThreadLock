// Rebuilds the folder structure Next.js requires (app/, app/about/, ...)
// from the flat files in this folder. Runs automatically before dev/build/start.
const fs = require("fs");
const path = require("path");

for (const name of fs.readdirSync(__dirname)) {
  if (!name.startsWith("app__")) continue;
  const target = path.join(__dirname, ...name.split("__"));
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(__dirname, name), target);
}
console.log("ThreadLock: app folder ready.");
