Registers [Roder](https://github.com/RoderAI/roder) as an ACP provider in Paseo so you can start and follow local Roder coding-agent sessions from Paseo desktop, web, and mobile clients.

## How it works

The plugin uses Paseo's `runAcpProvider` adapter to launch `roder acp` over stdio on your daemon host. Catalog discovery uses `workspaceOnlyCatalog: true`, so models and modes are read for a workspace rather than spawning `roder acp` globally.

## Setup

1. Install [Roder 0.3.25 or newer](https://github.com/RoderAI/roder#quick-start) on your daemon host.
2. Authenticate at least one model provider in Roder, such as running `roder auth login codex` or following the [model providers guide](https://github.com/RoderAI/roder/blob/master/docs/model-providers.md).
3. Enable plugins on your Paseo daemon (`>=0.21.0`) and add this plugin. Installation commands are in the [plugin README](https://github.com/RoderAI/paseo-plugin-roder#readme).

If `roder` is outside your daemon PATH, set `agents.providers.roder.command` in `~/.paseo/config.json` to the absolute binary path and keep `acp` as the second argument.

If a future release of Paseo bundles Roder natively, disable or remove this plugin so both do not register the `roder` provider ID.

## Capabilities and limits

- **Models and modes:** Lists models from the providers registered in Roder and exposes Roder's `default`, `accept_all`, and `bypass` permission modes. Model and mode selections persist per native thread.
- **Prompts and MCP:** Supports text prompts, PNG/JPEG/WebP/GIF image prompts (when the selected model supports images), streamed responses, cancellation, and injected stdio or streamable HTTP MCP servers so Paseo tools stay enabled.
- **Saved sessions:** Supports `session/list` and restoring saved sessions across daemon restarts when Roder's data directory, the session working directory, and matching MCP tool definitions remain available.
- **System prompt:** Stores Paseo's system prompt as persistent thread developer instructions alongside workspace `AGENTS.md`. Changing it requires a new session.
- **Data access and network:** The plugin itself makes no outbound network requests and never downloads or installs software. Prompts, workspace context, and tool results are passed to your locally installed `roder` binary, which sends requests to whichever model provider you configured in Roder.
- **Unsupported:** SSE MCP, MCP resources and prompts, session deletion, extra workspace roots, audio prompts, embedded resource content, and other Paseo metadata (`persist`, `providerOptions`, and `toolPolicy`).

See [Roder's ACP guide](https://github.com/RoderAI/roder/blob/master/docs/roder-acp.md) for protocol details.
