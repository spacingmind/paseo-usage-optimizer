Token saver trims token use for every coding agent in Paseo, whichever provider it runs on.

It does two things. A server hook adds a short block of instructions to each interactive agent when it opens, asking it to read only what it needs, avoid re-reading files, summarise long tool output and keep replies brief. A composer button reads the text you are typing and suggests a reasoning effort (low, medium, high or xhigh) using the rules of the Effort Optimizer mod for Claude Code: simple or conversational prompts get low, work that is costly to get wrong gets high, and long, important jobs get xhigh. Pressing the button applies it to the composer.

The instructions are delivered through Paseo's system prompt, so providers that connect through ACP may ignore them, and providers added as plugins must apply the prompt themselves. The effort button passes the value to the provider as given. A provider that does not offer that level, such as OpenCode models with only low, high and max, rejects it and Paseo shows an error.

The plugin reads the composer text locally and sends nothing outside the app or the daemon. It does not change models, intercept file reads or route sub-agents.
