#!/usr/bin/env node
import "dotenv/config";
import { runAgent } from "./agent.js";
import { fileURLToPath } from "node:url";
import fs from "node:fs";


//Load agent instructions from .md file
const INSTRUCTIONS_PATH = fileURLToPath(
  new URL("../src/AGENTS.md", import.meta.url)
);
const AGENT_INSTRUCTIONS = fs.existsSync(INSTRUCTIONS_PATH) ? fs.readFileSync(INSTRUCTIONS_PATH, "utf8") : "Let the user know that the instructions were not loaded correctly and that is all";


async function main() {
    /* 
    process.argv is an array of strings supplied by the shell. The first two entries are normally the 
    Node executable and the script path, so slice(2) keeps only what the user typed. join(" ")
    Why do we use slice(2)?
    Because the first two entries are normally reserved for Node and the script being executed.
    */
    const prompt = process.argv.slice(2).join(" ").trim();

    if (!prompt) {
        console.error('Usage: tweakedBot "your question"');
        process.exitCode = 1;
        return;
    }

    const answer = await runAgent(prompt, AGENT_INSTRUCTIONS);

    console.log("\nFINAL ANSWER:");

    //commented out potentially unnecessary console log for responses
    if (typeof answer === "string") {
        //console.log(answer);
    } else {
        // const { OT, Tokens } = answer;
        //console.log(OT);
        const {Tokens } = answer;
        console.log(Tokens);
    }


}

main().catch((error) => {
    console.error("Agent failed:", error);
    process.exitCode = 1;
});

// import "dotenv/config";

// import { runAgent } from "./agent.js";


// async function main() {

//     const answer =
//         /*expects a "goal" for the string */
//         await runAgent(`
//             Review my current Git changes.

//             Look for:
//             - bugs
//             - regressions
//             - unsafe behavior
//             - incorrect assumptions
//             - missing validation

//             Investigate related files when necessary.

//             Only report issues that you can support
//             with evidence from the repository.
//         `);


//     console.log( "\nFINAL ANSWER:" );

//     if (typeof answer === "string") {
//         console.log(answer);
//     } else {
//         const { OT, Tokens } = answer;

//         console.log(OT);
//         console.log(Tokens);
//     }
// }
// main();
