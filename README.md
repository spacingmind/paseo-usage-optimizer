# paseo-usage-optimizer

A Paseo plugin that reduces token use across every provider. It is a provider-neutral take on the
Read Router, Sub-agent Router and Effort Optimizer ideas from
[Nhật Anh AI's usage guide](https://nhatanh.ai/claude-usage/), limited to what Paseo hooks allow.

- `agent.open.before` appends short token-saving instructions to every interactive agent, including
  guidance to pick the cheapest Paseo profile tier (`quick`, `default`, `deep`) for sub-agents.
- A composer button suggests a reasoning effort from the prompt text.

It cannot enforce a sub-agent model or intercept a provider's native file reads.

Install: `paseo plugin add spacingmind/paseo-usage-optimizer` once listed, or
`paseo plugin install github:spacingmind/paseo-usage-optimizer`.
