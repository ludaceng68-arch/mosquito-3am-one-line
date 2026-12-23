// The Mosquito That Found You at 3 A.M.: One Line (make.fun, free, $2, 6 places).
// At most 100 characters, naming the time, the place in the room, and the bite spot.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt and reads it back to verify.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "3:04 a.m., ceiling corner: table for one, and your right ankle had no cover charge.";
const MAX = 100;

if (!LINE.trim() || LINE.length > MAX || /[\r\n]/.test(LINE))
  throw new Error(`entry must be one line of 1-${MAX} characters`);
if (!/3:04 a\.m\./.test(LINE) || !/ceiling corner/.test(LINE) || !/ankle/.test(LINE))
  throw new Error("entry must name the time, room place, and bite spot");

const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");
if (readFileSync(entryPath, "utf8") !== LINE)
  throw new Error("entry.txt read-back mismatch");
if (process.argv.includes("--check"))
  console.log(`${LINE.length}/${MAX} chars, one line, read-back ok`);
else console.log(LINE);
// Revision: verified against the brief's three required details before shipping.
