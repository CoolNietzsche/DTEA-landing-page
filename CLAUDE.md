# CLAUDE.md

This repo is the new website for DTEA (Digital Transformation Ethiopia Association, dtea.et).
Read README.md first: it has the structure, the status and the build order.

## Working rules

- Git commits carry only the user's own name as author. No `Co-Authored-By` lines, no session trailers,
  no "Generated with Claude Code" text in commits or pull requests.
- Real content only. Facts come from DTEA or dtea.et. Anything unknown is a visible `[placeholder]`.
- Plain copy, no em dashes, no buzzwords. Amharic text uses `lang="am"` and the `.cl-am` class.
- Colours and fonts live as tokens at the top of `app/(site)/site.css` ("Violet Night": orange `#F5A945`
  for labels and buttons, deep violet `#1F1340` for dark bands, violet `#6B3FD9` for links and hovers).
- Fonts are self-hosted with `@fontsource`. Do not switch back to `next/font/google`.
- Use `asset()` from `lib/asset-path.ts` for every image path.
- Check every change at 1440px and 390px wide before calling it done.

## Decisions already made

- Custom build on this template (the user chose it over other directions).
- Palette: Violet Night.
- Planned stack for the features: Payload CMS + Postgres for content, members and admin;
  Chapa for payments (covers Telebirr and CBE Birr); hosting not yet decided.
