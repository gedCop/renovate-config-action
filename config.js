// Shared self-hosted Renovate configuration for all opted-in gedCop repositories.
// Repositories may override settings with their own renovate.json (optional).
module.exports = {
  platform: 'github',
  // The workflow supplies the repository via RENOVATE_REPOSITORIES (one per matrix job).
  autodiscover: false,
  // No onboarding PRs; this config applies without a repo config file.
  onboarding: false,
  requireConfig: 'optional',
  extends: ['config:recommended', 'helpers:pinGitHubActionDigests'],
  // Only propose releases that have been published for at least 5 days.
  minimumReleaseAge: '5 days',
  // Do not create branches/PRs until the age check passes.
  internalChecksFilter: 'strict',
  packageRules: [
    {
      // One PR for all minor/patch/pin/digest updates.
      matchUpdateTypes: ['minor', 'patch', 'pin', 'pinDigest', 'digest'],
      groupName: 'minor and patch updates',
    },
    {
      // Major updates are never grouped: one PR per dependency.
      matchUpdateTypes: ['major'],
      addLabels: ['major'],
    },
  ],
  // Security fixes get their own PR, separate from routine updates.
  vulnerabilityAlerts: {
    groupName: 'security updates',
    addLabels: ['security'],
    // Security fixes are not delayed by the release-age wait.
    minimumReleaseAge: null,
  },
  // Ruby (bundler), NuGet, npm and GitHub Actions.
  enabledManagers: ['bundler', 'nuget', 'npm', 'github-actions'],
  prConcurrentLimit: 5,
  labels: ['dependencies'],
  semanticCommits: 'disabled',
};
