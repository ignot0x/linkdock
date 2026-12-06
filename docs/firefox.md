# Firefox installieren und aktualisieren

Die Firefox-Erweiterung synchronisiert wie Chrome die komplette **Lesezeichen-Symbolleiste** mit allen Unterordnern. Benötigt wird Firefox 140 oder neuer (Desktop).

## Installation

Firefox installiert dauerhaft nur von Mozilla signierte Erweiterungen. Es gibt zwei Wege:

### Dauerhaft: selbst signieren lassen (empfohlen)

1. Auf [addons.mozilla.org/developers](https://addons.mozilla.org/developers/) mit einem Firefox-Konto anmelden.
2. **Neues Add-on einreichen** → **Auf eigene Faust** (nicht gelistet) wählen.
3. Die Firefox-ZIP aus den GitHub Releases unverändert hochladen. `manifest.json` liegt direkt im Archiv.
4. Nach der automatischen Prüfung die signierte `.xpi` herunterladen und in Firefox per Drag & Drop oder über `about:addons` → Zahnrad → **Add-on aus Datei installieren** öffnen.

Die Erweiterungs-ID `linkdock@ignot0x.github.io` ist fest im Manifest eingetragen. Wer selbst signiert, sollte sie nicht ändern, sonst gelten Updates als neue Erweiterung und lokale Zuordnungen gehen verloren.

### Kurz testen: temporär laden

1. `about:debugging#/runtime/this-firefox` öffnen.
2. **Temporäres Add-on laden** und die Firefox-ZIP oder die `manifest.json` aus `dist/firefox` wählen.

Temporäre Add-ons verschwinden beim Beenden von Firefox. Ihre Einstellungen bleiben nicht erhalten.

## Einrichten

1. LinkDock in der Symbolleiste anheften (Puzzle-Symbol → Zahnrad → **An Symbolleiste anheften**).
2. LinkDock öffnen → **Server verbinden**.
3. Serveradresse und Zugangsschlüssel eintragen und den angefragten Zugriff auf die eigene Serveradresse erlauben.

Firefox fragt bei der Installation zusätzlich nach der Freigabe, Lesezeichen an den eigenen LinkDock-Server zu übertragen. Ohne diese Zustimmung kann die Leiste nicht abgeglichen werden.

## Aktualisieren

Eine neue Version erneut signieren lassen und die neue `.xpi` über die bestehende Installation installieren. Nicht vorher deinstallieren: So bleiben Einstellungen, Zuordnungen und noch nicht übertragene Änderungen erhalten.

## Verhalten und Einschränkungen

Die erste Verbindung führt Serversammlung und vorhandene Symbolleiste zusammen, genau wie unter [Chrome](chrome.md) beschrieben. Danach werden Änderungen in der Symbolleiste und im LinkDock-Menü in beide Richtungen übertragen, **auch Löschungen**.

- Nur die Lesezeichen-Symbolleiste wird synchronisiert. Lesezeichen-Menü, „Weitere Lesezeichen“ und mobile Lesezeichen bleiben außerhalb.
- **Trennlinien** bleiben nur in Firefox erhalten und werden nicht übertragen. Ein Ordner, der noch eine Trennlinie enthält, wird nicht gelöscht; LinkDock pausiert stattdessen.
- Nicht-HTTP(S)-Links (z. B. Bookmarklets, `about:`-Seiten) bleiben lokal.
- Firefox stellt Erweiterungen keine Favicons bereit. Links erscheinen im LinkDock-Menü mit dem neutralen Websymbol.

Bei Konflikten oder unterbrochenen Übertragungen die Hinweise in den Einstellungen lesen und zuerst eine Sicherung exportieren. Siehe [Betrieb](operations.md).
