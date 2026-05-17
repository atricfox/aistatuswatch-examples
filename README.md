# AI Status Watch Examples

[![Claude Status](https://aistatuswatch.com/api/badge/claude.svg)](https://aistatuswatch.com/claude-status)

Examples for using AI Status Watch in GitHub README files, scripts, dashboards, and lightweight incident triage workflows.

AI Status Watch is an independent Claude, Claude API, and Claude Code status checker:

- [Claude Status Today](https://aistatuswatch.com/claude-status)
- [Claude API Status](https://aistatuswatch.com/claude-api-status)
- [Claude Code Status](https://aistatuswatch.com/claude-code-status)
- [Claude Status Badge](https://aistatuswatch.com/claude-status-badge)
- [Free Claude Status API](https://aistatuswatch.com/api/status/claude)

## GitHub README Badge

Add this Markdown to a README:

```md
[![Claude Status](https://aistatuswatch.com/api/badge/claude.svg)](https://aistatuswatch.com/claude-status)
```

Badge endpoint:

```text
https://aistatuswatch.com/api/badge/claude.svg
```

## Free Claude Status API

JSON endpoint:

```text
https://aistatuswatch.com/api/status/claude
```

Quick check:

```bash
curl https://aistatuswatch.com/api/status/claude
```

JavaScript example:

```js
const response = await fetch("https://aistatuswatch.com/api/status/claude");
const status = await response.json();

if (status.status !== "operational") {
  console.log(`Claude status changed: ${status.status}`);
  console.log(status.recentIncidents);
}
```

## Examples

- [README badge](examples/readme-badge.md)
- [JavaScript status check](examples/check-claude-status.js)
- [GitHub Actions status check](examples/github-actions.md)

## Response Shape

```json
{
  "provider": "claude",
  "name": "Claude",
  "status": "operational",
  "indicator": "none",
  "description": "All Systems Operational",
  "checkedAt": "2026-05-17T08:08:51.000Z",
  "activeIncidents": 0,
  "components": [
    {
      "name": "Claude API (api.anthropic.com)",
      "status": "operational",
      "updatedAt": "2026-05-17T08:00:00.000Z"
    }
  ],
  "recentIncidents": [],
  "source": "https://status.claude.com/",
  "page": "https://aistatuswatch.com/claude-status"
}
```

## Notes

AI Status Watch reads public official status data from the Claude status page and adds lightweight triage context for users and developers.

This project is independent and is not affiliated with Anthropic, Claude, OpenAI, Google, or any other AI provider. For production-impacting decisions, confirm with the official provider status page.
