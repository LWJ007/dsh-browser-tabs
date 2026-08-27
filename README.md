# dsh-browser-tabs

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![dsh-plugin](https://img.shields.io/badge/dsh-plugin-ready-2ea44f.svg)](https://github.com/topics/dsh-plugin)

**在 DeepSeek Harness 里直接选择浏览器标签页** —— 输入 `/tabs` 弹出标签页选择器，点选后链接自动填入输入框。

A [DeepSeek Harness (DSH)](https://github.com/deepseek-ai) plugin that adds a `/tabs` slash command: typing `/tabs` opens a picker listing your browser tabs (via chrome-devtools-mcp); selecting one writes its URL into the composer.

---

## ✨ 功能 / Features

- **`/tabs`** — 弹出标签页选择器，列出当前浏览器所有标签页。
- **点选即填** — 选中某个标签页后，它的 URL 自动写入输入框（composer）。
- **操作你已登录的浏览器** — 通过 [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp)（`--autoConnect`）读取真实浏览器标签页，无需另起无头浏览器。

## 📦 安装 / Install

```sh
dsh plugin --profile web add github:LWJ007/dsh-browser-tabs
```

或通过 git 地址安装：

```sh
dsh plugin --profile web add https://github.com/LWJ007/dsh-browser-tabs.git
```

安装后**重启一次 `dsh`**（bundle 层在启动时组合）。

### 前置条件 / Prerequisites

1. DeepSeek Harness（`dsh`）web profile。
2. 在 DSH 的 MCP 管理器（`dsh-mcp-manager`）中配置 [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) 为 MCP server（stdio，`--autoConnect`）。插件通过 `mcp__chrome-devtools-mcp__list_pages` 工具读取标签页列表。

## 🚀 使用 / Usage

1. 在输入框输入 `/tabs`。
2. 弹出标签页选择器，列出所有浏览器标签页（标题 + URL）。
3. 点选某个标签页 —— 它的 URL 自动填入输入框。

## 🛠 工作原理 / How it works

- **宿主端**（`lib/index.js`）：注册 `GET /api/dsh-browser-tabs/pages` 路由，调用 `mcp__chrome-devtools-mcp__list_pages` 获取标签页列表，返回 JSON。
- **客户端**（`lib/client.js`）：把 `/tabs` 注册为 `popupSelect` 命令。`options` 从宿主路由拉取标签页；`onSelect` 通过 `conversation.input.setDraft` 把选中的 URL 写入输入框。

## 📄 许可证 / License

MIT