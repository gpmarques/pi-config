// Pass the absolute path to the installed Pi dist/index.js as the only argument.
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

assert.ok(process.argv[2], "Pass the installed Pi dist/index.js path.");
const temporary = await mkdtemp(join(tmpdir(), "pi-chart-"));
process.env.PI_CODING_AGENT_DIR = temporary;
globalThis.fetch = () => { throw new Error("Network is disabled in the chart check."); };
let session;
try {
  const { createAgentSession, createCodemodeExtension, DefaultResourceLoader,
    SessionManager, SettingsManager } = await import(pathToFileURL(process.argv[2]).href);
  const settingsManager = SettingsManager.inMemory({ defaultTools: ["codemode"] });
  const loader = new DefaultResourceLoader({
    cwd: temporary, agentDir: temporary, settingsManager,
    additionalExtensionPaths: [fileURLToPath(new URL(".", import.meta.url))],
    noSkills: true, noPromptTemplates: true, noThemes: true,
    extensionFactories: [createCodemodeExtension()],
  });
  await loader.reload();
  assert.deepEqual(loader.getExtensions().errors, []);
  ({ session } = await createAgentSession({
    cwd: temporary, agentDir: temporary, resourceLoader: loader, settingsManager,
    sessionManager: SessionManager.inMemory(), noTools: "builtin",
  }));
  session.setActiveToolsByName(["codemode"]);
  await session.bindExtensions({});
  assert.ok(session.getCallableToolNames().includes("chart"));
  assert.ok(!session.getActiveToolNames().includes("chart"));
  const codemode = session.agent.state.tools.find((tool) => tool.name === "codemode");
  assert.ok(codemode);
  async function run(code, id) {
    // Supply the assistant call required by Pi's nested-tool pipeline, without a model request.
    session.sessionManager.appendMessage({
      role: "assistant", content: [{ type: "toolCall", id, name: "codemode", arguments: { code } }],
      api: "openai-completions", provider: "test", model: "test", stopReason: "toolUse",
      usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, totalTokens: 0,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 } },
      timestamp: Date.now(),
    });
    session.refreshContext();
    return codemode.execute(id, { code });
  }
  const rendered = await run('image(await tools.chart({x:[1800000000000,1800000001000,1800000002000],y:[0,1,0],title:"Example"}))', "valid");
  assert.ok(!rendered.isError, JSON.stringify(rendered.content));
  const image = rendered.content.find((item) => item.type === "image");
  assert.ok(image, JSON.stringify(rendered.content));
  assert.equal(image.mimeType, "image/png");
  const png = Buffer.from(image.data, "base64");
  assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  assert.equal(png.readUInt32BE(16), 640);
  assert.equal(png.readUInt32BE(20), 480);
  const invalid = await run('await tools.chart({x:[0,1],y:[0,1,2]})', "invalid");
  assert.equal(invalid.isError, true);
  assert.match(JSON.stringify(invalid.content), /same length/);
  console.log("Installed Pi passed: package load, codemode-only exposure, QuickJS image(), 640×480 PNG, unequal-length rejection. No model/provider calls.");
} finally {
  session?.dispose();
  await rm(temporary, { recursive: true, force: true });
}
