# Light Conductor – Multi-Event Video-Upload-Worker

Ein Worker für **alle** deine Lightshow-Events. Keine Videodaten laufen durch den Worker.

## 1. Secrets im Cloudflare Dashboard setzen (geht auch am Handy)

Unter **Workers & Pages → dein Worker → Settings → Variables and Secrets → Add (Typ: Secret)**:

- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GOOGLE_REFRESH_TOKEN`
- `ALLOWED_ORIGIN` → `https://hunterjoeing.github.io`
- `TELEGRAM_BOT_TOKEN` → *(optional)* Bot-Token für Telegram-Benachrichtigung nach erfolgreichem Upload (wird per GitHub Actions automatisch synchronisiert)
- `TELEGRAM_CHAT_ID` → *(optional)* Ziel-Chat-ID für Telegram-Benachrichtigungen
- `EVENTS_CONFIG` → JSON mit deinen Events:

```json
{
  "huchenfeld": {
    "label": "Tesla Lightshow Huchenfeld",
    "folderId": "DEINE_GOOGLE_DRIVE_ORDNER_ID",
    "key": "a7x9k2",
    "active": true
  }
}
```

- **`key`:** optionaler Schutzcode für den Einladungslink (`""` = komplett offen ohne Key).
- **`active`:** `true` = Upload offen, `false` = Upload geschlossen.

## 2. Einladungslink für die Gruppe (nur 1 Link!)

```text
https://hunterjoeing.github.io/lightshow-upload/?event=huchenfeld&key=a7x9k2
```

Teilnehmer sehen **kein Passwort-Feld** und **kein Dropdown** – sie müssen nur Name, Ort, Video wählen und auf **Hochladen** tippen.

## 3. Google Cloud OAuth2 Refresh Token (einmalig)

1. <https://console.cloud.google.com/> → Projekt anlegen → **Google Drive API** aktivieren.
2. **OAuth-Zustimmungsbildschirm:** Extern → **In Produktion veröffentlichen („Publish App“)** *(sonst läuft das Token nach 7 Tagen ab!)*.
3. **Anmeldedaten → OAuth-Client-ID (Webanwendung)** → Weiterleitungs-URI: `https://developers.google.com/oauthplayground`.
4. **OAuth Playground** (<https://developers.google.com/oauthplayground>): Zahnrad → *Use your own OAuth credentials* → Client ID & Secret eintragen → Scope `https://www.googleapis.com/auth/drive` (oder `https://www.googleapis.com/auth/drive.file`, falls der Ordner von der App erstellt wurde) → **Authorize APIs** → **Exchange authorization code for tokens** → `Refresh token` kopieren.
