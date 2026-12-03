# Weightless: Foto-KI einrichten

Die GitHub-Pages-App ist eine statische Web-App. Sie darf deshalb keinen OpenAI-API-Schlüssel enthalten. Die Datei worker.js ist ein separater Cloudflare-Worker, der die Bildanfrage sicher an die OpenAI Responses API weiterleitet.

## Was benötigt wird?

- Ein Cloudflare-Konto für den Worker.
- Ein OpenAI-API-Projekt mit aktiviertem API-Zugriff und einem API-Schlüssel.
- Node.js auf einem Computer, um den Worker mit Wrangler zu veröffentlichen.

**Wichtig:** Ein ChatGPT-Go-Abonnement bezahlt keine API-Anfragen. ChatGPT und die OpenAI-API haben getrennte Abrechnungen. Lege in der API-Plattform bei Bedarf ein enges Ausgabenlimit fest, bevor du den Worker nutzt.

## 1. Worker veröffentlichen

Öffne das Weightless-Repository auf einem Computer und lade es herunter oder klone es. Öffne im Projektordner ein Terminal und führe aus:

    npm install --save-dev wrangler
    npx wrangler login
    npx wrangler deploy

Die Konfiguration in wrangler.toml enthält bereits den korrekten GitHub-Pages-Origin und das Standardmodell gpt-4.1-mini. Cloudflare zeigt nach dem Deploy eine Worker-Adresse an, etwa:

    https://weightless-food-ai.DEIN-CLOUDFLARE-NAME.workers.dev

Die App verwendet den Pfad /estimate-food.

## 2. Zwei Geheimnisse in Cloudflare hinterlegen

Erstelle einen OpenAI-API-Schlüssel in deinem OpenAI-API-Projekt. Er gehört ausschließlich in Cloudflare, nie in die Weightless-App oder in GitHub.

Erzeuge außerdem einen eigenen App-Zugangsschlüssel (mindestens 32 zufällige Zeichen), zum Beispiel im Terminal:

    node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

Speichere beide Werte als Cloudflare-Secrets:

    npx wrangler secret put OPENAI_API_KEY
    npx wrangler secret put APP_ACCESS_TOKEN

Bei jeder Aufforderung fügst du den jeweiligen Wert ein. Cloudflare legt mit dem Secret eine neue Worker-Version an. Die Werte werden nicht in die GitHub-Dateien geschrieben.

## 3. App verbinden

Öffne Weightless auf dem iPhone und wechsle zum Tab **KI-Chat**. Öffne **KI-Verbindung einrichten**.

- Worker-Adresse: https://weightless-food-ai.DEIN-CLOUDFLARE-NAME.workers.dev/estimate-food
- App-Zugangsschlüssel: genau der Wert, den du für APP_ACCESS_TOKEN in Cloudflare hinterlegt hast.

Tippe danach außerhalb des Feldes, damit der Wert gespeichert wird. Der Zugangsschlüssel wird separat im lokalen Browser-Speicher gehalten und nicht in den normalen Weightless-JSON-Export aufgenommen. Er ist dort allerdings nicht zusätzlich verschlüsselt: Schütze das iPhone mit Gerätecode/Face ID.

## Datenschutz und Grenzen

- Gewicht, Profil, PIN und Ernährungstagebuch werden nicht an den KI-Worker übermittelt.
- Nur Chatnachrichten und das ausgewählte Essensfoto werden an den Worker und zur Analyse an OpenAI gesendet.
- Worker und App speichern die Fotos nicht dauerhaft. Die Responses-Anfrage verwendet store: false.
- Ein Bild kann versteckte Zutaten wie Öl, Butter oder Soßen nicht zuverlässig zeigen. Kalorienwerte sind Näherungen und müssen bei Bedarf angepasst werden.
- Jede Analyse verbraucht API-Kontingent und kann Kosten verursachen. Die Bildverarbeitung wird nach OpenAI-API-Nutzung abgerechnet.
- Der Worker akzeptiert nur den festgelegten GitHub-Pages-Origin und verlangt zusätzlich einen privaten App-Zugangsschlüssel.

## Fehlersuche

- **401:** App-Zugangsschlüssel stimmt nicht mit APP_ACCESS_TOKEN überein.
- **503:** Beide Cloudflare-Secrets fehlen noch oder wurden falsch benannt.
- **HTTP 429 / API-Limit:** OpenAI-API-Guthaben, Projektlimits oder Ratenlimits prüfen.
- **CORS / Origin-Fehler:** APP_ORIGIN muss exakt https://yzg8fn8gvj-gif.github.io lauten.
- **Fotoformat nicht lesbar:** Das Bild als JPEG/PNG neu aufnehmen oder auswählen.
