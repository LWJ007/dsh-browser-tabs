# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 0.1.x   | :white_check_mark: |

## Reporting a Vulnerability

Please report security vulnerabilities by opening a [GitHub issue](https://github.com/LWJ007/dsh-browser-tabs/issues) or contacting the maintainer directly.

We take security seriously and will respond to reports as quickly as possible.

## Security Notes

This plugin reads browser tab information via `chrome-devtools-mcp` (`--autoConnect`) and exposes it through a loopback-only route (`/api/dsh-browser-tabs/pages`). The route is intended for local use only and should not be exposed to untrusted networks.

- The host route is loopback-only and does not require authentication.
- Tab titles and URLs are returned as-is; they may contain sensitive information.
- Only install this plugin in trusted environments.