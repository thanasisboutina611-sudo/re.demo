/**
 * Batch image generation via Vercel AI Gateway.
 * Requires AI_GATEWAY_API_KEY in .env.local (vck_* keys).
 * Note: Gateway may require a credit card on the Vercel account.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
dotenv.config({ path: path.join(root, ".env.local") });

const OUT = path.join(root, "public", "assets", "generated");
const MODEL = "bfl/flux-2-pro";
const BASE = "https://ai-gateway.vercel.sh/v1";

const keys = [
  process.env.AI_GATEWAY_API_KEY,
  process.env.AI_GATEWAY_API_KEY_2,
].filter(Boolean);

async function generate(name, prompt, size = "1024x1024") {
  let lastErr;
  for (const key of keys) {
    const res = await fetch(`${BASE}/images/generations`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ model: MODEL, prompt, n: 1, size }),
    });
    if (res.ok) {
      const json = await res.json();
      const b64 = json.data?.[0]?.b64_json;
      if (!b64) throw new Error(`No image data for ${name}`);
      fs.mkdirSync(OUT, { recursive: true });
      fs.writeFileSync(path.join(OUT, `${name}.png`), Buffer.from(b64, "base64"));
      console.log(`✓ ${name}.png`);
      return;
    }
    lastErr = await res.text();
  }
  throw new Error(`${name}: ${lastErr}`);
}

const jobs = process.argv.slice(2);
if (jobs.length === 0) {
  console.log("Usage: node scripts/generate-assets.mjs [job-name ...]");
  console.log("Keys loaded:", keys.length);
  process.exit(0);
}

for (const job of jobs) {
  await generate(job, `Mirror World fantasy game art: ${job}, no text`);
}
