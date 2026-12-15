# renovate-config-action

Composite action that drops the shared `config.js` on the runner and outputs its path (`config-file`), so workflows need no checkout.

```yaml
- id: cfg
  uses: gedCop/renovate-config-action@v1
- uses: renovatebot/github-action@v48.0.3
  with:
    configurationFile: ${{ steps.cfg.outputs.config-file }}
```
