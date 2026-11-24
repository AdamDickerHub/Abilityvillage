import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = path.resolve("client/src");
const output = process.env.A11Y_SOURCE_OUTPUT || "test-results/accessibility/source-inventory.json";
const files: string[] = [];
const walk = (dir: string) => { for (const entry of fs.readdirSync(dir, { withFileTypes: true })) { const name = path.join(dir, entry.name); if (entry.isDirectory()) walk(name); else if (name.endsWith(".tsx")) files.push(name); } };
walk(root);
const candidates: any[] = [];
let count = 0;
for (const file of files) {
  const source = fs.readFileSync(file, "utf8");
  const parsed = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const getAttrs = (node: ts.JsxOpeningLikeElement) => Object.fromEntries(node.attributes.properties.filter(ts.isJsxAttribute).map(attr => [attr.name.getText(parsed), attr.initializer?.getText(parsed).replace(/\s+/g, " ") ?? "true"]));
  const associated = new Set<string>();
  const collect = (node: ts.Node) => { if (ts.isJsxOpeningElement(node) && /^(label|Label)$/.test(node.tagName.getText(parsed))) { const attrs = getAttrs(node); if (attrs.htmlFor) associated.add(attrs.htmlFor); } ts.forEachChild(node, collect); };
  collect(parsed);
  const visit = (node: ts.Node) => {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const tag = node.tagName.getText(parsed), attrs = getAttrs(node);
      if (["input", "textarea", "select", "Input", "Textarea", "SelectTrigger"].includes(tag)) {
        count++;
        let wrapsLabel = false, hidden = attrs.type === '"hidden"' || attrs.type === "'hidden'";
        for (let parent = node.parent; parent; parent = parent.parent) if (ts.isJsxElement(parent)) {
          if (["label", "Label", "FormControl"].includes(parent.openingElement.tagName.getText(parsed))) wrapsLabel = true;
          if (getAttrs(parent.openingElement)["aria-hidden"] === '"true"') hidden = true;
        }
        const spread = node.attributes.properties.some(ts.isJsxSpreadAttribute);
        const inputButton = /["'](?:submit|button|reset|image)["']/.test(attrs.type || "");
        if (!hidden && !inputButton && !wrapsLabel && !attrs["aria-label"] && !attrs["aria-labelledby"] && !(attrs.id && associated.has(attrs.id))) {
          const position = parsed.getLineAndCharacterOfPosition(node.getStart(parsed));
          candidates.push({ file: path.relative(process.cwd(), file), line: position.line + 1, tag, id: attrs.id, placeholder: attrs.placeholder, spreadPropsRequireReview: spread, snippet: node.getText(parsed).slice(0, 550), classification: spread ? "Caller-provided labeling must be reviewed" : "No explicit label association found in this file; manual component review needed" });
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(parsed);
}
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, JSON.stringify({ filesScanned: files.length, controlsInspected: count, candidates, note: "Conservative source candidates, not confirmed runtime violations. Component abstraction and conditional steps require rendered axe or manual review. No files or forms changed." }, null, 2) + "\n");
console.log(`${files.length} TSX files; ${count} controls; ${candidates.length} candidates. ${output}`);
