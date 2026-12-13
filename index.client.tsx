import { type PluginClientContext, useComposer } from "@getpaseo/plugin/client";
import { Action } from "@getpaseo/plugin/client/ui";
import { suggestEffort } from "./shared/effort";

function EffortSuggestion() {
  const composer = useComposer();
  if (composer.prompt.trim().length === 0) return null;
  const suggested = suggestEffort(composer.prompt);
  if (suggested === composer.agent.thinking) return null;
  return (
    <Action
      title={`Effort: ${suggested}`}
      icon="Gauge"
      onPress={() => composer.setThinking(suggested)}
    />
  );
}

export default function contribute(client: PluginClientContext) {
  client.addComposerItem({ id: "effort-suggestion", Component: EffortSuggestion });
  return () => {};
}
