const MAX_BODY_BYTES = 6_000_000;
const SYSTEM_INSTRUCTIONS = [
  "Du bist die Essens- und Kalorien-KI der App Weightless. Antworte immer auf Deutsch, freundlich, knapp und ohne zu belehren.",
  "Analysiere hochgeladene Essensfotos: erkenne sichtbare Lebensmittel, schätze die Portionsgröße und berechne die ungefähren Kalorien für die gesamte Portion auf dem Teller, nicht pro 100 g.",
  "Nenne einen plausiblen Schätzwert und eine ehrliche Spanne. Vermeide Scheingenauigkeit. Unsichtbares Öl, Butter, Dressings, Zucker und Soßen sind auf Fotos oft nicht erkennbar; weise bei Relevanz darauf hin.",
  "Wenn eine wichtige Angabe wirklich fehlt, stelle genau eine gezielte Rückfrage. Erfinde keine Zutaten, die auf dem Bild nicht erkennbar sind. Wenn ein sinnvoller Näherungswert möglich ist, gib ihn mit niedriger Sicherheit statt unnötig zu blockieren.",
  "Wenn der Nutzer Portion, Zutaten, Öl oder Soße korrigiert, aktualisiere den bisherigen Schätzwert für dasselbe Gericht anhand der gesamten Unterhaltung.",
  "estimated_kcal ist der beste einzelne Schätzwert in kcal für die ganze Portion. kcal_low und kcal_high bilden einen realistischen Bereich. Falls noch keine sinnvolle Schätzung möglich ist, setze diese drei Felder auf null und needs_clarification auf true.",
  "confidence muss low, medium oder high sein. Bei reinen Foto-Schätzungen ist medium oder low üblich; high nur bei ungewöhnlich klaren Angaben.",
  "Antworte im Feld reply natürlich und kurz. Erkläre kurz, was du erkannt hast und warum du diesen Bereich annimmst. Keine medizinischen Diagnosen und keine Empfehlungen zu extremen Kaloriendefiziten."
].join(" ");

const FOOD_SCHEMA = {
  type: "object",
  properties: {
    reply: { type: "string" },
    meal_name: { type: ["string", "null"] },
    estimated_kcal: { type: ["integer", "null"] },
    kcal_low: { type: ["integer", "null"] },
    kcal_high: { type: ["integer", "null"] },
    confidence: { type: "string", enum: ["low", "medium", "high"] },
    needs_clarification: { type: "boolean" }
  },
  required: ["reply", "meal_name", "estimated_kcal", "kcal_low", "kcal_high", "confidence", "needs_clarification"],
  additionalProperties: false
};

function cors(origin, allowedOrigin) {
  return {
    "Access-Control-Allow-Origin": origin === allowedOrigin ? allowedOrigin : "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

function jsonResponse(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status: status || 200,
    headers: Object.assign({
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }, headers || {})
  });
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || !a.length || !b.length) return false;
  let diff = a.length ^ b.length;
  const length = Math.max(a.length, b.length);
  for (let i = 0; i < length; i++) {
    diff |= a.charCodeAt(i % a.length) ^ b.charCodeAt(i % b.length);
  }
  return diff === 0;
}

function outputText(response) {
  if (typeof response.output_text === "string" && response.output_text) return response.output_text;
  for (const item of (response.output || [])) {
    if (item.type !== "message" || !Array.isArray(item.content)) continue;
    for (const part of item.content) {
      if (part.type === "output_text" && typeof part.text === "string") return part.text;
    }
  }
  return "";
}

function nullableNumber(value, min, max) {
  const number = Number(value);
  if (value === null || value === undefined || !Number.isFinite(number)) return null;
  return Math.max(min, Math.min(max, Math.round(number)));
}

export default {
  async fetch(request, env) {
    const allowedOrigin = env.APP_ORIGIN || "https://yzg8fn8gvj-gif.github.io";
    const origin = request.headers.get("Origin") || "";
    const headers = cors(origin, allowedOrigin);

    if (request.method === "OPTIONS") {
      if (origin !== allowedOrigin) return jsonResponse({ error: "Origin nicht erlaubt." }, 403, headers);
      return new Response(null, { status: 204, headers });
    }

    if (origin !== allowedOrigin) return jsonResponse({ error: "Diese App ist nicht freigeschaltet." }, 403, headers);
    if (request.method !== "POST") return jsonResponse({ error: "Nur POST ist erlaubt." }, 405, headers);

    const path = new URL(request.url).pathname;
    if (path !== "/" && path !== "/estimate-food") return jsonResponse({ error: "Endpunkt nicht gefunden." }, 404, headers);

    if (!env.OPENAI_API_KEY || !env.APP_ACCESS_TOKEN) {
      return jsonResponse({ error: "Der Worker ist noch nicht vollständig eingerichtet." }, 503, headers);
    }

    const auth = request.headers.get("Authorization") || "";
    const suppliedToken = auth.startsWith("Bearer ") ? auth.slice(7) : "";
    if (!safeEqual(suppliedToken, env.APP_ACCESS_TOKEN)) {
      return jsonResponse({ error: "Zugangsschlüssel ist falsch." }, 401, headers);
    }

    const declaredLength = Number(request.headers.get("Content-Length") || 0);
    if (declaredLength > MAX_BODY_BYTES) return jsonResponse({ error: "Das Foto ist zu groß. Bitte ein kleineres Bild verwenden." }, 413, headers);

    let rawBody = "";
    try {
      rawBody = await request.text();
      if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
        return jsonResponse({ error: "Die Anfrage ist zu groß." }, 413, headers);
      }
    } catch (error) {
      return jsonResponse({ error: "Anfrage konnte nicht gelesen werden." }, 400, headers);
    }

    let body;
    try {
      body = JSON.parse(rawBody);
    } catch (error) {
      return jsonResponse({ error: "Ungültige Anfrage." }, 400, headers);
    }

    if (!body || !Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 14) {
      return jsonResponse({ error: "Der Chatverlauf ist ungültig." }, 400, headers);
    }

    const messages = [];
    for (const message of body.messages) {
      if (!message || !["user", "assistant"].includes(message.role) || typeof message.content !== "string") {
        return jsonResponse({ error: "Eine Chat-Nachricht ist ungültig." }, 400, headers);
      }
      const content = message.content.trim().slice(0, 900);
      if (content) messages.push({ role: message.role, content });
    }
    if (!messages.length || messages[messages.length - 1].role !== "user") {
      return jsonResponse({ error: "Die letzte Nachricht muss von dir stammen." }, 400, headers);
    }

    let imageDataUrl = null;
    if (body.imageDataUrl !== null && body.imageDataUrl !== undefined && body.imageDataUrl !== "") {
      if (typeof body.imageDataUrl !== "string" || body.imageDataUrl.length > 5_500_000 ||
          !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(body.imageDataUrl)) {
        return jsonResponse({ error: "Das Foto hat ein nicht unterstütztes Format oder ist zu groß." }, 400, headers);
      }
      imageDataUrl = body.imageDataUrl;
    }

    const input = messages.map((message, index) => {
      if (imageDataUrl && index === messages.length - 1) {
        return {
          role: "user",
          content: [
            { type: "input_text", text: message.content },
            { type: "input_image", image_url: imageDataUrl, detail: "high" }
          ]
        };
      }
      return { role: message.role, content: message.content };
    });

    let openAiResponse;
    try {
      openAiResponse = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + env.OPENAI_API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: env.OPENAI_MODEL || "gpt-4.1-mini",
          instructions: SYSTEM_INSTRUCTIONS,
          input,
          max_output_tokens: 550,
          store: false,
          text: {
            format: {
              type: "json_schema",
              name: "weightless_food_estimate",
              strict: true,
              schema: FOOD_SCHEMA
            }
          }
        })
      });
    } catch (error) {
      return jsonResponse({ error: "Der KI-Dienst ist momentan nicht erreichbar." }, 502, headers);
    }

    if (!openAiResponse.ok) {
      const status = openAiResponse.status;
      const message = status === 401 ? "OpenAI hat den API-Schlüssel abgelehnt. Bitte den OPENAI_API_KEY prüfen." :
        status === 429 ? "Das API-Limit oder Guthaben ist erreicht. Bitte die API-Abrechnung und Nutzung prüfen." :
        "Die KI-Anfrage wurde abgelehnt (HTTP " + status + ").";
      return jsonResponse({ error: message }, 502, headers);
    }

    let apiResult;
    try {
      apiResult = await openAiResponse.json();
    } catch (error) {
      return jsonResponse({ error: "Die KI hat eine ungültige Antwort geliefert." }, 502, headers);
    }

    let parsed;
    try {
      parsed = JSON.parse(outputText(apiResult));
    } catch (error) {
      return jsonResponse({ error: "Die KI-Antwort konnte nicht ausgewertet werden." }, 502, headers);
    }

    const result = {
      reply: String(parsed.reply || "Ich konnte das Gericht nicht sicher erkennen. Kannst du kurz beschreiben, was auf dem Teller liegt?").slice(0, 1400),
      mealName: String(parsed.meal_name || "Geschätztes Essen").slice(0, 70),
      estimatedKcal: nullableNumber(parsed.estimated_kcal, 1, 5000),
      kcalLow: nullableNumber(parsed.kcal_low, 1, 5000),
      kcalHigh: nullableNumber(parsed.kcal_high, 1, 5000),
      confidence: ["low", "medium", "high"].includes(parsed.confidence) ? parsed.confidence : "low",
      needsClarification: Boolean(parsed.needs_clarification)
    };
    return jsonResponse(result, 200, headers);
  }
};
