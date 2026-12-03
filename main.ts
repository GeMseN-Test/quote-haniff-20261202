// Entry post (live): https://x.com/xroot80/status/2128389618827698654
// Play code: makefun-fairway-sailboat-grain
// Quoted: https://x.com/HanifF_28/status/2128073829348266378
//
// Quote-Tweet HanifF's Post: X Engagement Race — entry program.
//
// Reads POST.json from the repository root (the address of the quote-tweet
// posted on X for this bounty) and copies it to /output/POST.json.
// That is all this program has to do: the house reads the post itself.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const source = new URL("./POST.json", import.meta.url);
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const post = JSON.parse(readFileSync(source, "utf8"));
if (typeof post.url !== "string" || !post.url.startsWith("https://x.com/")) {
  throw new Error("POST.json must hold {\"url\": \"https://x.com/<handle>/status/<id>\"}");
}
copyFileSync(source, `${outDir}/POST.json`);
console.log(`Entry post: ${post.url}`);
