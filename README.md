# ts-dojo-site

Öffentliche Website für die App **ts-dojo** (TypeScript lernen, offline): Datenschutzerklärung und
Support-Seite, ausgeliefert über GitHub Pages.

Public website for the **ts-dojo** app (learn TypeScript, offline): privacy policy and support
page, served via GitHub Pages.

| Seite / page | Deutsch | English |
| --- | --- | --- |
| Start / home | [`de/`](de/index.html) | [`en/`](en/index.html) |
| Datenschutz / privacy | [`de/datenschutz.html`](de/datenschutz.html) | [`en/privacy.html`](en/privacy.html) |
| Support | [`de/support.html`](de/support.html) | [`en/support.html`](en/support.html) |
| Impressum / imprint | [`de/impressum.html`](de/impressum.html) | [`en/imprint.html`](en/imprint.html) |

Live: <https://markusbeer.github.io/ts-dojo-site/>

## Regeln / rules

- Reines HTML + eine CSS-Datei (`style.css`). **Keine externen Ressourcen** (keine Webfonts, CDNs,
  Analyse, Cookies, kein JavaScript) – die Datenschutzerklärung sagt genau das zu. Jede Seite hat
  dazu eine strenge Content-Security-Policy (`default-src 'none'; style-src 'self'`).
- Bereitstellung direkt aus dem Branch `main` (Ordner `/`), ohne GitHub Actions. `.nojekyll`
  schaltet die Jekyll-Verarbeitung ab.
- Die Datenschutztexte sind mit `store/privacy-de.md` / `store/privacy-en.md` im (privaten)
  App-Repo synchron zu halten.
- Verantwortlich (Datenschutz): Markus Beer; Kontakt `ts-dojo@outlook.com`. Die Postanschrift steht
  nur im Impressum (`de/impressum.html`, `en/imprint.html`) – nötig, weil die Support-Seite um ein
  freiwilliges Trinkgeld bittet (§ 5 DDG).

Kein Code zum Wiederverwenden; die Texte gehören zu ts-dojo. / No reusable code here; the texts
belong to ts-dojo.
