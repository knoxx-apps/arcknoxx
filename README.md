# ArcKnoxx · Alle Links

Die Link-Seite für die Bio auf allen Plattformen: https://links.myknxx.com/ (alte Adresse knoxx-apps.github.io/arcknoxx leitet weiter; DNS: CNAME `links` → `knoxx-apps.github.io` bei ZAP, Datei `CNAME` nicht löschen)

Gemacht von Albert aka ArcKnoxx (Knoxx Apps). Läuft kostenlos über GitHub Pages, ohne Cookies, ohne Tracking, ohne API-Schlüssel.

## Was drin ist
- `links.json`: **die einzige Datei, die man pflegt.** Alle Links stehen hier.
- `index.html`: baut die Seite aus `links.json` (Design, Icons, Vorschauen).
- `minecraft.html`: Anleitung zum KnoxxServer (ATM10 Sky · Knoxx Voice Edition). Kein Modpack-Download: ATM-Packs dürfen nicht weiterverteilt werden, Spieler holen das Original bei CurseForge und installieren Simple Voice Chat dazu.
- `datenschutz.html`: Datenschutz der Seite. Impressum = KnoxxFit-Impressum.
- `img/`: Profilbild (Twitch-Avatar), Knoxx-Apps-Logo, KnoxxFit-Logo, Vorschaubild für geteilte Links (`og.jpg`).
- `scripts/pruefen.mjs`: prüft `links.json` (läuft bei jedem PR als Check „Links prüfen“).

## Neuen Link eintragen
1. In `links.json` den passenden Bereich suchen (Community, Meine Kanäle, Apps von Knoxx Apps, Twitch-Erweiterungen, Plugins) oder einen neuen Bereich anlegen.
2. Einen Eintrag hinzufügen:
   ```json
   { "id": "knoxx-neu", "titel": "Knoxx Neu", "text": "Ein Satz, was es ist", "url": "https://…", "icon": "knoxx", "farbe": "#2BD99A", "status": "live" }
   ```
3. `status` entscheidet, ob man es sieht:
   - `live` = veröffentlicht, wird angezeigt
   - `test` = Test/Beta, wird mit Schild **Beta** angezeigt
   - `bald` = vorgemerkt, **unsichtbar** (z. B. Twitch-Panels im Review)
4. Per PR einreichen. Ist der Check grün, mergen. Nach 1–2 Minuten ist es live.

Vorgemerkt sind schon: KnoxxLists+, KnoxxClocks, KnoxxCurrentSong, Knoxx Socials (alle `bald`). Wenn sie veröffentlicht sind: `url` auf den echten Store-Link setzen und `status` auf `live`.
KnoxxFit: sobald die App im Play Store öffentlich ist, beim Eintrag `knoxxfit-android` die `url` auf den Play-Store-Link setzen und `status` auf `live`.

## Felder
| Feld | Pflicht | Bedeutung |
|---|---|---|
| `id` | ja | eindeutiger Name, nur für uns |
| `titel` | ja | fette Zeile |
| `text` | nein | kleine Zeile darunter |
| `url` | ja | Ziel, immer `https://` |
| `status` | ja | `live`, `test` oder `bald` |
| `icon` | nein | `discord`, `twitch`, `youtube`, `tiktok`, `instagram`, `facebook`, `android`, `knoxx`, `knoxxfit` |
| `bild` | nein | eigenes Bild statt Icon, z. B. `img/knoxxfit.png` |
| `farbe` | nein | Farbe des Icon-Kästchens, z. B. `#9146FF` |
| `gross` | nein | `true` = hervorgehobene Karte (Discord) |
| `vorschau` | nein | macht den Eintrag ein- und ausklappbar: `{ "art": "twitch", "kanal": "…" }`, `{ "art": "youtube", "kanal_id": "UC…", "liste": "shorts" }` (`shorts`, `videos` = Querformat, `alle`), `{ "art": "tiktok", "name": "…", "text": "…" }` (eigene Karte), `{ "art": "instagram", "beitrag": "https://www.instagram.com/p/…/" }`, `{ "art": "facebook", "seite": "https://…" }` |

## Vorschauen (ausklappbar)
Twitch, YouTube, TikTok, Instagram und Facebook sind ein- und ausklappbar. Beim Aufklappen lädt der Inhalt direkt: Twitch-Live-Ansicht, YouTube-Shorts, TikTok-Karte im Knoxx-Design, neuester Insta-Fotobeitrag, Facebook-Seite. Darunter immer ein Knopf zum Profil. Discord und Apps sind direkte Links.
- **Neues Insta-Foto?** In `links.json` bei `instagram` den Link in `vorschau.beitrag` ersetzen.
- **Erstes Querformat-Video auf YouTube?** Bei `youtube` `"liste": "videos"` (nur Querformat) oder `"alle"` setzen.

## Andere Projekte
Neue Veröffentlichung? Kurz als Übergabe-Issue an Projekt Knoxx melden (siehe knoxx-gedaechtnis `uebergaben.md`) oder direkt per PR hier eintragen.
