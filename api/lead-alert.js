import { sendLeadAlert } from "./leadAlert.js";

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

function readLead(body) {
  if (!body || typeof body !== "object") return null;
  const fullName = String(body.full_name || "").trim();
  const business = String(body.business_name || "").trim();
  const email = String(body.email || "").trim();
  if (!fullName || !business || !email) return null;
  return {
    id: body.id || null,
    full_name: fullName.slice(0, 200),
    business_name: business.slice(0, 200),
    email: email.slice(0, 255),
    phone: String(body.phone || "").slice(0, 30),
    preferred_contact_method: String(body.preferred_contact_method || "").slice(0, 40),
    industry: String(body.industry || "").slice(0, 100),
    team_size: String(body.team_size || "").slice(0, 40),
    current_tools: Array.isArray(body.current_tools) ? body.current_tools.slice(0, 20) : [],
    biggest_bottleneck: String(body.biggest_bottleneck || "").slice(0, 100),
    source: body.source || null,
    source_url: body.source_url || null,
    utm_params: body.utm_params || null,
    referrer: body.referrer || null,
    user_agent: body.user_agent || null,
    created_at: body.created_at || new Date().toISOString(),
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

  const lead = readLead(req.body);
  if (!lead) {
    res.status(400).json({ ok: false, error: "invalid_lead" });
    return;
  }

  try {
    const result = await sendLeadAlert(lead);
    res.status(200).json({ ok: true, sent: Boolean(result.ok), skipped: Boolean(result.skipped) });
  } catch (error) {
    console.error("lead alert failed:", error);
    res.status(200).json({ ok: true, sent: false });
  }
}
