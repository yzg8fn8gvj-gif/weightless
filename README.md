# Weightless

Persönlicher Kalorien- und Punktebegleiter als installierbare Web-App (PWA).

## Funktionen

- Vierstellige PIN beim ersten Start; PIN wird als PBKDF2-Hash gespeichert.
- Profil mit Alter, Größe, Gewicht und Geschlecht.
- Kalorienziel auf Basis der Mifflin-St.-Jeor-Schätzung, zunächst mit niedrigem Aktivitätsfaktor und einem einstellbaren Defizit.
- Essen als Kalorien und Punkte erfassen (1 Punkt = 10 kcal).
- Bewegung separat erfassen. Für Aktivität werden 50 % der eingetragenen Aktivitätskalorien als Bonusbudget gutgeschrieben.
- Gewicht und Verlauf dokumentieren.
- Lokale Datenspeicherung sowie JSON-Backup.

## GitHub Pages aktivieren

In den Repository-Einstellungen unter **Settings → Pages** die Bereitstellung über **Deploy from a branch** auswählen, Branch `main`, Ordner `/ (root)`. Danach ist die App unter `https://yzg8fn8gvj-gif.github.io/weightless/` erreichbar.

## iPhone

Die URL in Safari öffnen → Teilen → **Zum Home-Bildschirm**. So lässt sich Weightless wie eine App starten.

## Datenschutz und Grenzen

Die App speichert Profildaten und Einträge nur lokal im Browser dieses Geräts. Die vierstellige PIN ist eine Komfortsperre und ersetzt keine Gerätesperre; die gespeicherten Profildaten sind nicht zusätzlich verschlüsselt. Schütze dein iPhone mit Face ID oder Gerätecode und verwende die App nicht auf einem gemeinsam genutzten Gerät. Browserdaten können verloren gehen; deshalb regelmäßig ein Backup exportieren.

Eine direkte Apple-Health-Verknüpfung ist in einer reinen Web-App nicht möglich. Dafür wird eine native iOS-App bzw. eine native Komponente mit HealthKit-Berechtigung benötigt. Die aktuelle Version bietet eine manuelle Eingabe von Aktivitätskalorien.

Das Kalorienziel ist eine grobe Orientierung und keine medizinische Empfehlung. Die Mifflin-St.-Jeor-Formel liefert eine Schätzung, keine Messung. Die App ist nicht für Minderjährige oder medizinisch betreute Ernährungssituationen ausgelegt.


## Food tools (added)

- **Nutrition label photo:** the app loads Tesseract.js from a CDN and attempts OCR on the label. The kcal/100 g result is only a best-effort extraction and must be checked against the package. If OCR fails, enter the value manually.
- **Serving slider:** set grams and calculate kcal and points instantly (10 kcal = 1 point).
- **Saved meals:** save kcal per serving and add favorites to the daily food log with one tap.
- **Meal photo AI chat:** send a photo of a plated meal, receive an estimated total portion calorie value and range, clarify ingredients/portion size in a conversation, edit the result and add it to the diary with one tap.
- The AI chat uses a separate Cloudflare Worker (worker.js) as a secure proxy. The OpenAI API key stays in a Cloudflare secret and is never placed in the public app. Setup is described in CLOUDFLARE_SETUP.md.
- Photos and chat messages are sent to the configured Worker and OpenAI for analysis. Uploaded photos and the chat transcript are not stored persistently by the Weightless frontend; the OpenAI Responses request uses store: false. Estimates are approximate, especially for oil, sauces and hidden ingredients.

## Lebensmittel-Suche (BLS 4.0)

- Die Eingabe „Was hast du gegessen?“ bietet eine Suche in mehr als 7.000 Lebensmitteleinträgen des Bundeslebensmittelschlüssels (BLS 4.0).
- Nach Auswahl eines Treffers werden kcal je 100 g angezeigt. Die App rechnet die gewählte Grammmenge in Portions-kcal um. Ohne Treffer bleibt die manuelle Eingabe möglich.
- Datenquelle und Attribution: Max Rubner-Institut (2025), Bundeslebensmittelschlüssel (BLS), Version 4.0, DOI: https://doi.org/10.25826/Data20251217-134202-0, Lizenz CC BY 4.0: https://creativecommons.org/licenses/by/4.0/deed.de. Die Daten werden für die Suche technisch als JSON genutzt und für die gewählte Portionsgröße umgerechnet.
- Such-API / technische JSON-Aufbereitung: FoodIndex, https://food-index.de/developers (unabhängiges Angebot, keine amtliche Stelle).
- Nur der eingegebene Suchbegriff wird an die FoodIndex-API gesendet. Profil, Gewicht, PIN und Ernährungstagebuch bleiben lokal auf dem Gerät. Eine Internetverbindung ist für die Suche erforderlich.
- BLS-Werte sind durchschnittliche Angaben je 100 g essbaren Anteil. Bei Markenprodukten und verpackter Ware hat die Nährwerttabelle auf der konkreten Verpackung Vorrang; hierfür ist der Foto-Scanner vorgesehen.

- **Haushaltsmaße beim Essen-Tracking:** Nach der Lebensmittelauswahl kann die Portion je nach Lebensmittel als Stück, Scheibe, Tasse, Becher, Esslöffel, Teelöffel, Handvoll, Milliliter oder Gramm eingegeben werden. Für typische Stück- und Haushaltsmaße werden hinterlegte Durchschnittsgewichte verwendet; die Umrechnung ist als Näherung gekennzeichnet. Die BLS-Nährwerte selbst bleiben pro 100 g essbarem Anteil.
