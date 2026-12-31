import {
  bodyTooLarge,
  buildLeadPayload,
  canForwardLead,
  forwardWebhook,
  honeypotFilled,
} from "./leadAlert.js";

const ALLOWED_ORIGINS = new Set([
  "https://www.drebuilds.online",
  "https://drebuilds.online",
  "http://localhost:8080",
  "http://127.0.0.1:8080",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
]);

function corsHeaders(origin) {
  const allow = origin && ALLOWED_ORIGINS.has(origin) ? origin : "https://www.drebuilds.online";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type",
    Vary: "Origin",
  };
}

export default async function handler(req, res) {
  const origin = req.headers.origin;
  const headers = corsHeaders(origin);
  Object.entries(headers).forEach(([key, value]) => res.setHeader(key, value));

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method_not_allowed" });
    return;
  }

  // Always succeed for the browser. The lead is already saved.
  try {
    if (bodyTooLarge(req.body) || honeypotFilled(req.body)) {
      res.status(200).json({ ok: true });
      return;
    }

    const payload = buildLeadPayload(req.body || {});
    if (canForwardLead(payload.lead)) {
      await forwardWebhook(process.env.LEAD_WEBHOOK_URL, payload);
    }
  } catch (error) {
    console.error(JSON.stringify({
      event: "webhook_failed",
      message: error instanceof Error ? error.message : "unknown",
    }));
  }

  res.status(200).json({ ok: true });
}
