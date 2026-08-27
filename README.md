# dsh-command-tabs

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![dsh-plugin](https://img.shields.io/badge/dsh-plugin-ready-2ea44f.svg)](https://github.com/topics/dsh-plugin)

A [DeepSeek Harness (DSH)](https://github.com/deepseek-ai) plugin that adds a `/tabs` slash command: typing `/tabs` opens a picker listing your browser tabs (via chrome-devtools-mcp); selecting one writes its URL into the composer.

## Features

- **`/tabs`** — open a popup picker listing all browser tabs.
- **Select a tab** — its URL is written into the composer input automatically.
- Works with your **logged-in browser** via [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) (`--autoConnect`).

## Prerequisites

- DeepSeek Harness (`dsh`) with the web profile.
- [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) configured as an MCP server in DSH (via the MCP manager, `dsh-mcp-manager`). The plugin reads the tab list from the `mcp__chrome-devtools-mcp__list_pages` tool.

## Install

```sh
dsh plugin --profile web add github:<your-username>/dsh-command-tabs
```

After installing, restart `dsh` (bundle layers are composed at startup).

## Usage

1. Type `/tabs` in the composer.
2. A picker opens listing your browser tabs.
3. Select a tab — its URL is written into the composer.

## How it works

- **Host side** (`lib/index.js`): registers `GET /api/dsh-command-tabs/pages`, which calls `mcp__chrome-devtools-mcp__list_pages` and returns the tab list as JSON.
- **Client side** (`lib/client.js`): registers `/tabs` as a `popupSelect` command. Its `options` fetch the tab list from the host route; `onSelect` writes the chosen URL into the composer via `conversation.input.setDraft`.

## License

MIT