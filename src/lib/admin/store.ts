import { promises as fs } from "fs";
import path from "path";
import type { AdminStore } from "./types";
import { createSeedStore } from "./seed";

const STORE_PATH = path.join(process.cwd(), "data", "admin-store.json");

async function ensureStore(): Promise<AdminStore> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    return JSON.parse(raw) as AdminStore;
  } catch {
    const seed = createSeedStore();
    await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(seed, null, 2), "utf-8");
    return seed;
  }
}

export async function readStore(): Promise<AdminStore> {
  return ensureStore();
}

export async function writeStore(data: AdminStore): Promise<void> {
  await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
  await fs.writeFile(STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export async function updateStore(updater: (store: AdminStore) => AdminStore): Promise<AdminStore> {
  const current = await readStore();
  const next = updater(structuredClone(current));
  await writeStore(next);
  return next;
}
