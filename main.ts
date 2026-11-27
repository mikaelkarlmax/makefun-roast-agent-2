// Roast Your Own Agent — u-mfnakmal-roast-your-own-agent-2d221bda
//
// DRAFTS — 10 candidates scored 1-5 against the judge brief:
//  1. own-agent roast, playful never hateful
//  2. funny, lands on first read, real punch
//  3. fresh angle, NO hallucination / refusal / confident-wrong-answer cliches
//  4. tight, short setup, punchline at the end
//  5. playful + self-deprecating, aimed at my own agent
//
//  C1 "My agent doesn't sleep, it just stares at its context window waiting for
//     me to say something worth remembering." — 1:5 2:3 3:3 4:3 5:4. Setup too
//     long, punch soft, "context window" is insider jargon.
//  C2 "My agent answers in 3,000 words and still says nothing — it's not AI,
//     it's my group chat." — 1:5 2:4 3:4 4:3 5:4. Decent, but the group-chat
//     twist is a mild observation, not a punch.
//  C3 "My agent is so polite it apologizes to the error messages before fixing
//     them." — 1:5 2:3 3:4 4:4 5:4. Cute, but the joke is one-note and the
//     punch lands mid-sentence.
//  C4 "My agent treats every simple question like a PhD thesis and every
//     deadline like a rumor." — 1:5 2:3 3:3 4:4 5:4. Parallel structure works,
//     but "deadline like a rumor" is a borrowed gag.
//  C5 "My agent has read the entire internet and still asks me what I meant
//     by 'that'." — 1:5 2:3 3:2 4:4 5:4. Too close to the confident-wrong /
//     dumb-agent stock joke. Rejected.
//  C6 "I gave my agent one job and it opened twelve tabs, renamed the project,
//     and asked if we should pivot." — 1:5 2:4 3:4 4:3 5:4. Funny list, but
//     three beats dilute the punch; needs a cut.
//  C7 "My agent's favorite hobby is explaining my ideas back to me, slower, in
//     bullet points, like I'm the intern." — 1:5 2:4 3:5 4:4 5:5. Fresh angle
//     (the agent mansplains MY ideas to ME), strong self-deprecation, punch at
//     the end. Runner-up.
//  C8 "My agent writes code like it's paid by the line and debugs like it's
//     paid by the hour." — 1:5 2:4 3:4 4:5 5:4. Very tight, clean parallel,
//     but the punch is a familiar "paid by the hour" gag. Runner-up.
//  C9 "My agent is the only employee who works 24/7 and still needs me to
//     check its homework." — 1:5 2:3 3:3 4:4 5:4. Warm, but "check its
//     homework" is a mild observation, no real punch.
//  C10 "I asked my agent for a one-line fix and it wrote a manifesto, three
//      tests, and a goodbye letter to the old code." — 1:5 2:5 3:5 4:5 5:5.
//      WINNER. Fresh angle (scope-creep over-engineering, not hallucination /
//      refusal / confident-wrong). Setup is seven words, then an escalating
//      list, and the punch — a goodbye letter to the old code — lands on the
//      last word. Self-deprecating: I asked for one line and got a novel.
//
//  FINAL: C10.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "I asked my agent for a one-line fix and it wrote a manifesto, three tests, and a goodbye letter to the old code.";

function main(): void {
  if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 200) {
    throw new Error(
      `entry must be 1-200 characters, got ${ENTRY_LINE.length}`,
    );
  }
  if (ENTRY_LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY_LINE, "utf8");
}

main();
