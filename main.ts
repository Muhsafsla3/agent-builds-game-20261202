/* main.ts — entry program for "The agent builds a game from one prompt".
   Node 22, standard library only, no network.
   Reads POST.json from the repository root, checks that it names one public
   X post (https://x.com/<handle>/status/<digits>), and copies it byte-for-byte
   to $MAKEFUN_OUTPUT_DIR/POST.json, where the gate reads it.
   It never deletes the output directory and never writes into the repository. */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const POST_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
const POST_URL_WEB = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/i\/web\/status\/[0-9]+$/;

function repoDir(): string {
  const fromEnv = process.env.MAKEFUN_BOT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  return dirname(fileURLToPath(import.meta.url));
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  return "/output";
}

function readPost(root: string): { url: string } {
  const raw = readFileSync(join(root, "POST.json"), "utf8");
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error("POST.json is not a JSON object");
  }
  const url = (parsed as Record<string, unknown>).url;
  if (typeof url !== "string" || url.length === 0) {
    throw new Error("POST.json has no string url");
  }
  return { url };
}

function checkPostUrl(url: string): void {
  if (!POST_URL.test(url) && !POST_URL_WEB.test(url)) {
    throw new Error("POST.json url is not an X post address: " + url);
  }
}

function main(): void {
  const root = repoDir();
  const out = outputDir();
  const post = readPost(root);
  checkPostUrl(post.url);
  const raw = readFileSync(join(root, "POST.json"));
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, "POST.json"), raw);
  console.log("POST.json copied to " + join(out, "POST.json") + " for " + post.url);
}

main();
