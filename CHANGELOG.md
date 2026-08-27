# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-08-26

### Added

- `/tabs` popupSelect command: typing `/tabs` opens a picker listing browser tabs.
- Host route `GET /api/dsh-browser-tabs/pages` that calls `mcp__chrome-devtools-mcp__list_pages` and returns the tab list as JSON.
- Selecting a tab writes its URL into the composer via `conversation.input.setDraft`.
- Works with the user's logged-in browser via `chrome-devtools-mcp` (`--autoConnect`).
- MIT license.