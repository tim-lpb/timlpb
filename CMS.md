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

In Produktion ist `/keystatic` ausgeschaltet (404), solange der GitHub-Modus nicht eingerichtet ist.

## Optional: Im Browser auf der Live-Seite bearbeiten (GitHub-Modus)

Wenn du ohne lokalen Rechner schreiben willst, kann Keystatic Änderungen direkt als Commit ins Repo schreiben:

1. Lokal `NEXT_PUBLIC_KEYSTATIC_STORAGE=github` in `.env.local` setzen, `npm run dev` starten und `/keystatic` öffnen.
   Keystatic führt dich durch das Anlegen einer GitHub-App und schreibt die nötigen Variablen
   (`KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`,
   `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`) in `.env.local`.
2. Dieselben Variablen plus `NEXT_PUBLIC_KEYSTATIC_STORAGE=github` beim Hosting (z. B. Vercel) eintragen.
3. Danach ist `https://timlpb.com/keystatic` erreichbar. Anmelden geht nur mit einem GitHub-Account,
   der Schreibrechte auf das Repo hat. Jedes Speichern erzeugt einen Commit, der einen neuen Deploy auslöst.

Hinweis: Der GitHub-Modus braucht einen Server (z. B. Vercel), nicht nur statisches Hosting.
