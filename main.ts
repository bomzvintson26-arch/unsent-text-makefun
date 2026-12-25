// One Sentence: The Text Message You Wish You Had Sent.
// Writes the unsent sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "I should have said thank you that night instead of acting like I didn't need anyone.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
