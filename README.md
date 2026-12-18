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

Install the reviewed plugin from the [Paseo plugin registry](https://paseo.sh/plugins):

```sh
paseo plugin add roderai/roder
```

Or paste `roderai/roder` into **Settings -> Plugins -> Plugin source** and select **Install plugin**.

To install directly from GitHub instead (for example, to target a specific branch, tag, or commit with `--ref`):

```sh
paseo plugin add git:RoderAI/paseo-plugin-roder
```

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
