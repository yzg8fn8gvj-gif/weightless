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
