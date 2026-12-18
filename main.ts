import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sceneName = "scene.jpg";
const scene = join(here, sceneName);

mkdirSync(outDir, { recursive: true });
copyFileSync(scene, join(outDir, "entry.png"));
console.log("entry written");
