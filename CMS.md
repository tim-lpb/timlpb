# CMS (Keystatic)

Die Inhalte der Seite (Blog, About-Text, Projekte) werden mit [Keystatic](https://keystatic.com) gepflegt.
Keystatic ist ein „Git-basiertes“ CMS: Es gibt keine Datenbank und keinen externen Dienst.
Alle Inhalte liegen als normale Textdateien im Repository und werden beim Build in statische Seiten umgewandelt.

## Wo liegt was?

| Inhalt          | Datei(en)                         | Seite               |
|-----------------|-----------------------------------|---------------------|
| Blogposts       | `content/posts/<slug>.mdoc`       | `/blog`, `/blog/<slug>` |
| Projekte        | `content/projects/<slug>.mdoc`    | `/projects`, `/projects/<slug>` |
| About-Text      | `content/pages/about.mdoc`        | `/about`            |
| Bilder          | `public/img/blog/…`, `public/img/projects/…` | |

Eine `.mdoc`-Datei besteht aus einem Kopf mit Feldern (Titel, Datum, …) und dem Text in Markdown darunter.
Man kann sie also auch direkt im Editor bearbeiten. Das Admin-Interface schreibt genau dieselben Dateien.

Das Schema (welche Felder es gibt) steht in `keystatic.config.ts`, das Auslesen in `src/lib/content.ts`.
Layout und Stil bleiben im Code: `src/app/(site)/…` für die Seiten und `.markdoc` in `globals.css` für den CMS-Text.

## Inhalte bearbeiten (lokal)

```bash
npm install
npm run dev
```

Dann <http://localhost:3000/keystatic> öffnen. Dort gibt es:

- **About page**: den About-Text
- **Blog posts**: neue Posts anlegen, bearbeiten, löschen
- **Projects**: Projekte mit Titel, Kurzbeschreibung, Vorschaubild, Reihenfolge und eigener Projektseite

Beim Speichern landen die Änderungen als Dateien in `content/` bzw. `public/img/`.
Danach wie gewohnt committen und pushen, und mit dem nächsten Deploy sind sie online.

**Entwürfe:** Neue Blogposts sind standardmäßig als *Draft* markiert. Sie erscheinen nur lokal (mit „Draft“-Label).
Zum Veröffentlichen das Häkchen bei *Draft* entfernen.

## Sicherheit

- **Ohne GitHub-Modus** (aktueller Stand) ist das CMS auf der Live-Seite komplett aus:
  `/keystatic` und `/api/keystatic/*` antworten mit 404. Bearbeiten geht nur lokal.
- **Mit GitHub-Modus** gibt es zwei Sperren:
  1. Anmelden dürfen nur die GitHub-Accounts in `KEYSTATIC_ALLOWED_USERS` (Standard: `tim-lpb`,
     mehrere mit Komma trennen). Alle anderen bekommen beim Login einen Fehler und sehen das CMS nicht.
  2. Gespeichert wird mit deinem eigenen GitHub-Login. GitHub erlaubt Commits nur Accounts mit
     Schreibrechten auf das Repo, also nur dir (und Collaborators, falls du welche hinzufügst).

## Im Browser auf der Live-Seite bearbeiten (GitHub-Modus)

So kannst du direkt auf timlpb.com schreiben. Jedes Speichern wird ein Commit auf `main`, und Vercel deployt danach automatisch.

1. **GitHub-App anlegen (einmalig, lokal):**
   - Im Projektordner (neben `package.json`) eine Datei `.env.local` mit der Zeile `NEXT_PUBLIC_KEYSTATIC_STORAGE=github` anlegen.
   - `npm run dev` (neu) starten und <http://127.0.0.1:3000/keystatic> öffnen, dann „Log in with GitHub“ klicken.
   - Keystatic zeigt die Setup-Seite. Bei „Deployed App URL“ `https://timlpb.com` eintragen, das Organisationsfeld leer lassen
     und „Create GitHub App“ klicken. GitHub fragt nach einem App-Namen (z. B. `timlpb-cms`) und Bestätigung,
     danach schreibt Keystatic diese Variablen in die Datei `.env`:
     `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.
   - Die App nur auf das Repo `tim-lpb/timlpb` installieren, wenn GitHub danach fragt.
2. **Callback-URL prüfen:** Auf GitHub unter *Settings → Developer settings → GitHub Apps → (deine App)*
   sollte bei „Callback URL“ `https://timlpb.com/api/keystatic/github/oauth/callback` stehen. Falls nicht, ergänzen.
3. **Variablen bei Vercel eintragen:** Im Vercel-Projekt unter *Settings → Environment Variables* die vier Werte aus
   `.env.local` plus `NEXT_PUBLIC_KEYSTATIC_STORAGE=github` hinzufügen (Environment: Production).
   Optional `KEYSTATIC_ALLOWED_USERS`, wenn mehr als `tim-lpb` rein darf.
4. **Neu deployen** (z. B. „Redeploy“ in Vercel). Danach `https://timlpb.com/keystatic` öffnen und mit GitHub anmelden.

`.env` und `.env.local` werden nicht committet (`.env*` steht in `.gitignore`). Das Client Secret und `KEYSTATIC_SECRET` niemals ins Repo schreiben.

Wenn du lokal weiter ohne GitHub arbeiten willst, die Zeile `NEXT_PUBLIC_KEYSTATIC_STORAGE=github` in `.env.local` wieder auskommentieren.
