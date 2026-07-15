// Regenerates src/data/products.json from data/products.csv.
// Run automatically via `npm start` (prestart hook) or manually via `npm run build:data`.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const csvPath = path.join(__dirname, "..", "data", "products.csv");
const outPath = path.join(__dirname, "..", "src", "data", "products.json");

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (inQuotes) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.length > 1 || r[0] !== "");
}

const raw = readFileSync(csvPath, "utf8");
const rows = parseCsv(raw);
const [header, ...dataRows] = rows;

const products = dataRows.map((cells) => {
  const record = {};
  header.forEach((key, idx) => {
    record[key] = cells[idx] ?? "";
  });
  return {
    id: record.id,
    name: record.name,
    brand: record.brand,
    category: record.category,
    price: Number.parseFloat(record.price),
    currency: record.currency || "EUR",
    imageUrl: record.imageUrl,
    retailerUrl: record.retailerUrl || undefined,
    size: record.size || undefined,
    description: record.description || undefined,
  };
});

writeFileSync(outPath, JSON.stringify(products, null, 2) + "\n", "utf8");
console.log(`Generated ${products.length} products -> ${path.relative(process.cwd(), outPath)}`);
