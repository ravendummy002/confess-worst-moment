// Confess Your Worst Moment — one line confessing a worst
// moment. make.fun entry for
// u-nayyy-confess-your-worst-moment-841ae7ef.
// Writes the confession, one line, to /output/entry.txt.
//
// The confession is funny because the worst moment is a
// reply-all: a meme about the meeting, sent to the entire
// company, while the sender was still in the meeting. The
// sender has never recovered — and neither has the meme, which
// is still circulating.

import { mkdirSync, writeFileSync } from "node:fs";

const confession =
  "I confess: I once replied-all to the entire company with a meme mocking the meeting I was in, while I was still in the meeting. I have never recovered. Neither has the meme.";

const TOP = 200;

if (confession.length < 1 || confession.length > TOP) {
  throw new Error(`confession must be 1-${TOP} characters; got ${confession.length}`);
}
const lines = confession.split("\n");
if (lines.length !== 1 || confession.trim().length === 0) {
  throw new Error("confession must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", confession, "utf8");
console.log(`wrote /output/entry.txt (${confession.length} characters)`);
console.log(confession);
