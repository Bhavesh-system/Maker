import Stream = require("node:stream");
const { getSystemPrompt } = require("./prompts");

const ollama = require("ollama").default;
require("dotenv").config();


const OLLAMA_API_KEY = process.env.OLLAMA_API_KEY




async function main() {
 const stream = await ollama.chat({
    model: "deepseek-v3.1:671b-cloud",
    messages: [
        {
        role: "system",
        content: getSystemPrompt()
      },
        { role: "user", content: "C code of Hello world" }],
    stream:true
  });

   for await (const chunk of stream) {
    process.stdout.write(chunk.message.content);
  }
}


main();