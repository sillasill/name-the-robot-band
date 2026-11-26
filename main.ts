import * as fs from "node:fs";

// The gag: a robot band named after its own power problem, whose hit song
// dies the way its batteries do — the punchline is the band failing live.
const line =
  "The Low Batteries \u2014 hit song 'We Died Mid-Chorus', which cuts out halfway through.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
