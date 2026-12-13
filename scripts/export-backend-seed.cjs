// One-time import of the reviewed public catalog/content, never internal source material.
const fs = require("node:fs"),
  vm = require("node:vm"),
  path = require("node:path");
const root = path.join(__dirname, ".."),
  ctx = { window: {} };
vm.createContext(ctx);
for (const file of ["data", "datasets"])
  vm.runInContext(
    fs.readFileSync(path.join(root, "behinteck/js/" + file + ".js"), "utf8"),
    ctx,
  );
const site = fs.readFileSync(path.join(root, "behinteck/js/site.js"), "utf8");
const start = site.indexOf("  var T = ") + 10,
  end = site.indexOf("\n\n  function t(", start);
const content = JSON.parse(site.slice(start, end).trim().replace(/;$/, ""));
fs.writeFileSync(
  path.join(root, "backend/seed/public.json"),
  JSON.stringify({ catalog: ctx.window.BEHINTECK, content }, null, 2) + "\n",
);
