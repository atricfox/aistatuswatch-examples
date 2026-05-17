# GitHub Actions Example

This example checks Claude status from a GitHub Actions workflow.

```yaml
name: Claude Status Check

on:
  workflow_dispatch:
  schedule:
    - cron: "*/30 * * * *"

jobs:
  check-claude:
    runs-on: ubuntu-latest
    steps:
      - name: Check Claude status
        run: |
          STATUS=$(curl -s https://aistatuswatch.com/api/status/claude | jq -r '.status')
          echo "Claude status: $STATUS"
          if [ "$STATUS" != "operational" ]; then
            echo "Claude is not operational. See https://aistatuswatch.com/claude-status"
            exit 1
          fi
```

Use this as a lightweight signal only. Confirm production-impacting decisions with the official Claude status page.
