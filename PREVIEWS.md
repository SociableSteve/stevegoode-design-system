# Pull request Storybook previews

The preview workflow runs after successful **Design system checks** for a same-repository PR targeting `main`. It consumes the exact `storybook-static` artifact from that CI run and uses the trusted default-branch Wrangler config and lockfile. No pull request code or downloaded site JavaScript is executed with deployment credentials. Fork PRs do not receive previews. The latest open PR head must match the CI run; state is rechecked immediately before deployment and link publication. Cloudflare Preview `pr-N` is separate from production and is deleted after merge, closure, or retargeting away from `main`. Cleanup is dispatched to trusted `main` even when the PR target changes, and rechecks eligibility before deletion. The per-PR queue preserves pending cleanup runs. These previews are public; never include private content.

## Enable

1. Create a separate GitHub environment named `storybook-preview`, restricted to the `main` branch. Store a dedicated Cloudflare Workers Scripts Edit API token scoped to the account as `CLOUDFLARE_API_TOKEN` (secret) and the account ID as `CLOUDFLARE_ACCOUNT_ID` (variable). Do not reuse the production environment credentials; token rights are still account-level.
2. Merge the preview workflow, then set the **repository** variable `DEPLOY_STORYBOOK_PREVIEWS` to `true`. The existing production opt-in is unchanged. A successful production deployment with `preview_urls: true` must have activated the workers.dev preview host before testing PR previews. This also enables public Worker version URLs; the Storybook is public.
3. On an open same-repo PR, rerun Design system checks. After both checks pass, verify the Storybook preview workflow and its single PR comment. Open the preview and confirm the production URL is unchanged. Update the PR to check the URL is stable, then close/merge and verify Cloudflare deleted only that preview.

The Design system checks run and the Storybook preview run are separate. The preview job validates the deployed Storybook index before posting its URL to the PR. A green checks run alone does not establish that the preview is reachable. Subsequent successful commits should update the same preview URL and replace the existing bot comment with the new verified commit.

If deployment fails, review the separate preview workflow run without printing credentials. Cleanup failures (including a missing preview) remain visible; check the exact PR preview in Cloudflare and retry if necessary. Disable future previews by clearing the repository variable; existing previews remain until explicitly deleted, so complete cleanup before disabling. Never delete the production Worker.

No permanent staging server is needed. See [Cloudflare Worker Previews](https://developers.cloudflare.com/workers/previews/) and [preview CI examples](https://developers.cloudflare.com/workers/previews/examples/).
