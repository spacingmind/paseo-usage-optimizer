import type { PluginServerContext } from "@getpaseo/plugin/server";

const GUIDANCE = [
  "Token budget: keep context small.",
  "Read only the files and line ranges you need; do not re-read a file you already have.",
  "Prefer search over opening whole files, and summarise long tool output instead of repeating it.",
  "If the request names no file or success condition, ask one short question before exploring.",
  "Keep replies short. Do not restate the task or the diff.",
].join(" ");

export default function contribute(server: PluginServerContext) {
  server.addHook("agent.open.before", async ({ request }) => {
    if (request.purpose === "history" || request.background) return;
    return {
      ...request,
      appendSystemPrompt: [...(request.appendSystemPrompt ?? []), GUIDANCE],
    };
  });
  return () => {};
}
