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
| Browser-Demo / browser demo | [`demo/`](demo/index.html) | (gleiche Seite, Sprache umschaltbar / same page) |

**bash-dojo** (Schwester-App, Bash lernen / sister app, learn Bash) – im Ordner `bash-dojo/`:

| Seite / page | Deutsch | English |
| --- | --- | --- |
| Start / home | [`bash-dojo/de/`](bash-dojo/de/index.html) | [`bash-dojo/en/`](bash-dojo/en/index.html) |
| Datenschutz / privacy | [`bash-dojo/de/datenschutz.html`](bash-dojo/de/datenschutz.html) | [`bash-dojo/en/privacy.html`](bash-dojo/en/privacy.html) |
| Support | [`bash-dojo/de/support.html`](bash-dojo/de/support.html) | [`bash-dojo/en/support.html`](bash-dojo/en/support.html) |
| Impressum / imprint | [`bash-dojo/de/impressum.html`](bash-dojo/de/impressum.html) | [`bash-dojo/en/imprint.html`](bash-dojo/en/imprint.html) |

Die bash-dojo-App verlinkt genau diese Pfade – nicht umbenennen. / The bash-dojo app links to exactly
these paths – do not rename them.

**py-dojo** (Schwester-App, Python lernen / sister app, learn Python) – im Ordner `py-dojo/`:

| Seite / page | Deutsch | English |
| --- | --- | --- |
| Start / home | [`py-dojo/de/`](py-dojo/de/index.html) | [`py-dojo/en/`](py-dojo/en/index.html) |
| Datenschutz / privacy | [`py-dojo/de/datenschutz.html`](py-dojo/de/datenschutz.html) | [`py-dojo/en/privacy.html`](py-dojo/en/privacy.html) |
| Support | [`py-dojo/de/support.html`](py-dojo/de/support.html) | [`py-dojo/en/support.html`](py-dojo/en/support.html) |
| Impressum / imprint | [`py-dojo/de/impressum.html`](py-dojo/de/impressum.html) | [`py-dojo/en/imprint.html`](py-dojo/en/imprint.html) |

Auch hier gilt: Die py-dojo-App verlinkt genau diese Pfade – nicht umbenennen. / Same here: the py-dojo
app links to exactly these paths – do not rename them.

**ts-dungeon** (Schwester-App, TypeScript als Pixel-Rollenspiel / sister app, TypeScript as a pixel
role-playing game) – im Ordner `ts-dungeon/`:

| Seite / page | Deutsch | English |
| --- | --- | --- |
| Start / home | [`ts-dungeon/de/`](ts-dungeon/de/index.html) | [`ts-dungeon/en/`](ts-dungeon/en/index.html) |
| Datenschutz / privacy | [`ts-dungeon/de/datenschutz.html`](ts-dungeon/de/datenschutz.html) | [`ts-dungeon/en/privacy.html`](ts-dungeon/en/privacy.html) |
| Support | [`ts-dungeon/de/support.html`](ts-dungeon/de/support.html) | [`ts-dungeon/en/support.html`](ts-dungeon/en/support.html) |
| Impressum / imprint | [`ts-dungeon/de/impressum.html`](ts-dungeon/de/impressum.html) | [`ts-dungeon/en/imprint.html`](ts-dungeon/en/imprint.html) |

Diese Pfade sind für die ts-dungeon-App und den Store-Eintrag vorgesehen – nicht umbenennen. / These paths
are reserved for the ts-dungeon app and its Store listing – do not rename them.

Live: <https://markusbeer.github.io/ts-dojo-site/>

## Regeln / rules

- Reines HTML + eine CSS-Datei (`style.css`). **Keine externen Ressourcen** (keine Webfonts, CDNs,
  Analyse, Cookies, kein JavaScript) – die Datenschutzerklärung sagt genau das zu. Jede Seite hat
  dazu eine strenge Content-Security-Policy (`default-src 'none'; style-src 'self'`).
- **JSON-LD ist erlaubt:** `de/index.html` und `en/index.html` enthalten einen Block
  `<script type="application/ld+json">`. Das sind Daten für Suchmaschinen, kein Code; der Browser führt
  ihn nicht aus, die CSP bleibt unverändert. Keine Bewertungen oder Nutzerzahlen erfinden.
- **Ausnahme `demo/`:** die Browser-Demo (Kapitel 1 der App). Sie ist gebaut, nicht von Hand
  geschrieben, läuft mit JavaScript – nur eigene Dateien, nichts Externes – und hat ihre eigene CSP
  in `demo/index.html`. Nichts darin von Hand ändern.
- Bereitstellung direkt aus dem Branch `main` (Ordner `/`), ohne GitHub Actions. `.nojekyll`
  schaltet die Jekyll-Verarbeitung ab.
- Die Datenschutztexte sind mit `store/privacy-de.md` / `store/privacy-en.md` im (privaten)
  App-Repo synchron zu halten.
  Für bash-dojo ist die Grundlage `docs/store.md` → „Datenschutz“ im (privaten) bash-dojo-Repo,
  für py-dojo `store/privacy-de.md` / `store/privacy-en.md` im (privaten) py-dojo-Repo,
  für ts-dungeon `docs/store.md` → „Datenschutz“ im (privaten) ts-dungeon-Repo.
- Verantwortlich (Datenschutz): Markus Beer; Kontakt `ts-dojo@outlook.com`. Die Postanschrift steht
  nur im Impressum (`de/impressum.html`, `en/imprint.html`) – nötig, weil die Support-Seite um ein
  freiwilliges Trinkgeld bittet (§ 5 DDG).

## Nach einem neuen Store-Release / after a new Store release

Erst ändern, wenn die Version im Store **veröffentlicht** ist:

- Lektionszahl und Kapitel in `index.html`, `de/index.html`, `en/index.html` (Text, `description`,
  Open Graph, JSON-LD), dazu die Liste der npm-Pakete.
- Screenshots in `img/`: `*-de.webp` / `*-en.webp` (1600×900) und `og-*.png` (1200×630), erzeugt aus
  `store/screenshots/` im App-Repo.
- Neue oder entfernte Seiten in `sitemap.xml` (absolute URLs) nachtragen. Eine `robots.txt` hätte unter
  `/ts-dojo-site/` keine Wirkung.

## Browser-Demo aktualisieren / refresh the demo

Die Demo wird im (privaten) App-Repo gebaut: `pnpm build:demo` erzeugt `dist-demo/` und prüft dabei,
dass nur Kapitel 1 im Bundle steckt (Details: `docs/store.md` → „Web-Demo“ im App-Repo). Dann den
Ordner `demo/` hier komplett durch den Inhalt von `dist-demo/` ersetzen (alte Dateien löschen, die
Dateinamen enthalten Hashes), z. B. in PowerShell aus dem Ordner dieses Repos:

```powershell
Remove-Item -Recurse -Force demo; Copy-Item -Recurse ..\ts-dojo\dist-demo demo
```

Danach `demo/index.html` im Browser prüfen (über einen lokalen Server, nicht per `file://`) und
committen. Merge nach `main` = sofort öffentlich.

Kein Code zum Wiederverwenden; die Texte gehören zu ts-dojo, bash-dojo, py-dojo bzw. ts-dungeon. / No reusable code here;
the texts belong to ts-dojo, bash-dojo, py-dojo and ts-dungeon.
