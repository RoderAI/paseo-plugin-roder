# Paseo Roder Provider Plugin

Standalone [Paseo](https://paseo.sh) server plugin that registers [Roder](https://github.com/RoderAI/roder) (`roder acp`) as an ACP provider.

## Prerequisites

1. Install [Roder 0.3.25 or newer](https://github.com/RoderAI/roder#quick-start) on your Paseo daemon host.
2. Configure and authenticate at least one model provider in Roder, for example:
   ```sh
   roder auth login codex
   ```
   See [Roder's model providers guide](https://github.com/RoderAI/roder/blob/master/docs/model-providers.md) for API keys and other backends.
3. Enable plugins on your Paseo daemon (`>=0.21.0`).

## Install in Paseo

Install directly from GitHub:

```sh
paseo plugin add git:RoderAI/paseo-plugin-roder
```

Or paste `git:RoderAI/paseo-plugin-roder` into **Settings -> Plugins -> Plugin source** and select **Install plugin**.

If `roder` is not on your daemon's `PATH`, set `agents.providers.roder.command` in `~/.paseo/config.json`:

```json
{
  "agents": {
    "providers": {
      "roder": {
        "command": ["/absolute/path/to/roder", "acp"]
      }
    }
  }
}
```

Then run `paseo reload`.

## Development

```sh
npm install --ignore-scripts --no-audit --no-fund
npm run typecheck
npm test
npm pack --dry-run --ignore-scripts
```

## License

[MIT](LICENSE)
