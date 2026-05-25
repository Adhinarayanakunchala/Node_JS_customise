import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, "../database.json");

const SEED_DATA = {
  students: [
    { id: 1, name: "marut", age: 20, city: "varanasi" },
    { id: 2, name: "vicky", age: 21, city: "varanasi" },
    { id: 3, name: "nisha", age: 22, city: "varanasi" }
  ],
  teachers: [
    { id: 1, name: "kumar", age: 20, city: "varanasi" },
    { id: 2, name: "vikram", age: 21, city: "varanasi" },
    { id: 3, name: "pooja", age: 22, city: "varanasi" }
  ],
  users: []
};

const initDb = async () => {
  try {
    await fs.access(DB_PATH);
  } catch {
    await fs.writeFile(DB_PATH, JSON.stringify(SEED_DATA, null, 2), "utf-8");
  }
};

export const readDb = async () => {
  await initDb();
  const data = await fs.readFile(DB_PATH, "utf-8");
  const parsed = JSON.parse(data);
  
  if (!parsed.users) {
    parsed.users = [];
    await fs.writeFile(DB_PATH, JSON.stringify(parsed, null, 2), "utf-8");
  }
  
  return parsed;
};

export const writeDb = async (data) => {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
};
