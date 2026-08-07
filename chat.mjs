import { OpenRouter } from "@openrouter/sdk";

const apiKey = process.env.OPENROUTER_API_KEY;
if (!apiKey) {
  console.error("Missing OPENROUTER_API_KEY environment variable.");
  console.error("Get one at https://openrouter.ai/keys");
  process.exit(1);
}

const model = process.env.OPENROUTER_MODEL ?? "openai/gpt-4o";
const prompt = process.argv.slice(2).join(" ") || "Hello, how are you?";

const openRouter = new OpenRouter({ apiKey });

const result = await openRouter.chat.send({
  messages: [{ role: "user", content: prompt }],
  model,
  stream: true,
});

for await (const chunk of result) {
  const delta = chunk.choices[0]?.delta?.content;
  if (delta) process.stdout.write(delta);
}
process.stdout.write("\n");
