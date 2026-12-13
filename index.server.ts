import type { PluginServerContext } from "@getpaseo/plugin/server";

const GUIDANCE = [
  "Token budget: keep context small.",
  "Read only the files and line ranges you need; do not re-read a file you already have.",
  "Prefer search over opening whole files, and summarise long tool output instead of repeating it.",
  "If the request names no file or success condition, ask one short question before exploring.",
  "Keep replies short. Do not restate the task or the diff.",
].join(" ");

const SUBAGENTS = [
  "Sub-agents: when you create agents with the Paseo create_agent tool, call list_profiles first and pick the cheapest tier that fits the job.",
  "Use the quick profile for reading, searching, summarising and mechanical edits; the default profile for ordinary coding and writing; the deep profile only for hard or risky work.",
  "Copy the profile's provider, model, modeId and thinkingOptionId into create_agent, and give each sub-agent one narrow task with the exact files to read.",
].join(" ");

export default function contribute(server: PluginServerContext) {
  server.addHook("agent.open.before", async ({ request }) => {
    if (request.purpose === "history" || request.background) return;
    return {
      ...request,
      appendSystemPrompt: [...(request.appendSystemPrompt ?? []), GUIDANCE, SUBAGENTS],
    };
  });
  return () => {};
}
