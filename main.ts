// Titik masuk entri Boost-X harian untuk grader make.fun.
//
// Tugasnya ringkas: baca POSTS.json yang ada di samping file ini (daftar URL
// quote post yang sudah diterbitkan), lalu tulis hasilnya ke folder output.
// Folder tujuan diambil dari MAKEFUN_OUTPUT_DIR; bila variabel itu tidak
// disetel, dipakai /output seperti di lingkungan grader.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts: string[] };
const posts = data.posts;
if (!Array.isArray(posts) || posts.length === 0 || posts.some((p) => typeof p !== "string")) {
  throw new Error("POSTS.json harus berisi daftar URL post yang tidak kosong");
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "POSTS.json"), JSON.stringify({ posts }, null, 2) + "\n");
writeFileSync(join(out, "entry.txt"), posts.join("\n") + "\n");

console.log(`Boost-X: ${posts.length} post tertulis ke ${out}`);
