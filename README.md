# renovate-config-action

Composite action that runs [Renovate](https://github.com/renovatebot/github-action) with the shared `config.js` bundled in this repo. Pinning the action tag pins both the Renovate action version and the config.

```yaml
- uses: gedCop/renovate-config-action@v2
  with:
    token: ${{ steps.app-token.outputs.token }}
    repository: gedCop/my_repo
    dry-run: 'false'   # optional
    log-level: info    # optional
```

Inputs: `token` (required), `repository` (required), `dry-run`, `log-level`.

Versions: `v2` bundles the Renovate action and runs it (current). `v1` only placed `config.js` on the runner.
