# DEN-2020 Project Portfolio

Public portfolio for an explicitly reviewed selection of DEN-2020 projects.

This checkout contains public content only. Owner records, drafts, infrastructure inventories, local paths and internal links must stay outside the repository and outside its build. A browser toggle, query parameter or CSS hiding is not access control.

There is no owner mode or owner endpoint in the public application. The local owner catalogue is maintained separately and is not imported by this project. A private source repository may belong to a publicly approved product; source availability is labelled separately.

## Review and publication

`public-approval.json` records the card slugs, exact links and explicit approval of the sanitized candidate. `npm run build` permits local review; `npm run release:check` and Pages require approval matching the exact manifest and tracked source/assets digest. Changed content requires a new review. The approved candidate replaces sensitive screenshots with neutral concept illustrations.

Adding a project requires a reviewed public-only description, safe screenshot, public URL verification, matching manifest entry and explicit approval. A local publication request is a proposal, never permission to publish. Run `npm run verify`, review desktop/mobile, then separately authorize the release. Preserve the verification meta tags and canonical sitemap.

This change sanitizes the next source snapshot and build. It does not erase older Git history, existing GitHub files or the currently deployed site. History changes require a separate approved operation.

## Content checklist

Before adding or updating a project:

- verify every public repository and demo URL;
- derive technical claims from the current code or README;
- label unavailable source code as private instead of linking to a missing repository;
- use an authentic screenshot, a clearly labelled architecture diagram, or an explicitly labelled concept illustration;
- remove local paths, internal URLs, user/device names, credentials, tokens, and real customer data;
- omit performance, security, medical, or business-result claims without reproducible evidence.

## Команды

```bash
npm run dev
npm run verify
npm run build
```

## Publishing

The site is deployed to GitHub Pages through the workflow in `.github/workflows/pages.yml`.

Only the reviewed public content is eligible for publication. Do not copy owner reports, backups, catalogues or QA snapshots into this repository.

## Analytics

Analytics is optional and disabled when no measurement ID is configured. To enable GA4, add a repository variable named `GA_MEASUREMENT_ID` with a value such as `G-XXXXXXXXXX`, then run the Pages workflow again. The measurement ID is public configuration, not a secret.

The tracker loads only after explicit visitor consent, respects Do Not Track and Global Privacy Control, disables advertising signals, and is scheduled outside the critical rendering path.
