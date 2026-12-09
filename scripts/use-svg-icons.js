// Run once from the project root:  node scripts/use-svg-icons.js
// Replaces: import { Feather } from "@expo/vector-icons";
// with:     import Feather from "<relative path>/components/Icon";
const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();
const TARGET = path.join(ROOT, "components", "Icon");
const OLD = /import\s*\{\s*Feather\s*\}\s*from\s*["']@expo\/vector-icons["'];?/;
let changed = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", "android", "ios", "dist", ".expo"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".js")) {
      const src = fs.readFileSync(full, "utf8");
      if (!OLD.test(src)) continue;
      let rel = path.relative(path.dirname(full), TARGET).split(path.sep).join("/");
      if (!rel.startsWith(".")) rel = "./" + rel;
      fs.writeFileSync(full, src.replace(OLD, `import Feather from "${rel}";`));
      console.log("updated", path.relative(ROOT, full));
      changed++;
    }
  }
}
for (const d of ["app", "components"]) if (fs.existsSync(path.join(ROOT, d))) walk(path.join(ROOT, d));
console.log(changed + " file(s) updated");
