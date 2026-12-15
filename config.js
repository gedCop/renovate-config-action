// Shared self-hosted Renovate configuration for all opted-in gedCop repositories.
// Repositories may override settings with their own renovate.json (optional).
module.exports = {
  platform: 'github',
  // The workflow supplies the repository via RENOVATE_REPOSITORIES (one per matrix job).
  autodiscover: false,
  // No onboarding PRs; this config applies without a repo config file.
  onboarding: false,
  requireConfig: 'optional',
  // group:all puts every update into a single PR per repository.
  extends: ['config:recommended', 'helpers:pinGitHubActionDigests', 'group:all'],
  // Ruby (bundler), NuGet, npm and GitHub Actions.
  enabledManagers: ['bundler', 'nuget', 'npm', 'github-actions'],
  prConcurrentLimit: 5,
  labels: ['dependencies'],
  semanticCommits: 'disabled',
};
