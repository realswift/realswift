const assert = require("node:assert");
const { OpenRouter } = require("@openrouter/sdk");

assert.strictEqual(typeof OpenRouter, "function", "OpenRouter export should be a class/constructor");

const client = new OpenRouter({ apiKey: "test-key" });
assert.ok(client, "OpenRouter client should instantiate");

console.log("@openrouter/sdk smoke test passed");
