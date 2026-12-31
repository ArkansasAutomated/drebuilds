import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const allowedOrigins = (Deno.env.get("LEAD_CAPTURE_ALLOWED_ORIGINS") || "https://drebuilds.online,https://www.drebuilds.online")
  .split(",")
  .map((origin) => origin.trim());

const cors = (origin: string | null) => ({
  ...(origin && allowedOrigins.includes(origin) ? { "Access-Control-Allow-Origin": origin } : {}),
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
});

Deno.serve(async (request) => {
  const origin = request.headers.get("origin");
  if (request.method === "OPTIONS") return new Response("ok", { headers: cors(origin) });
  if (request.method !== "POST" || (origin && !allowedOrigins.includes(origin))) {
    return new Response(JSON.stringify({ error: "Not allowed" }), { status: 403, headers: { ...cors(origin), "Content-Type": "application/json" } });
  }

  try {
    const body = await request.json();
    const required = ["business_name", "industry", "team_size", "bottleneck", "full_name", "email", "phone"];
    if (required.some((key) => !String(body[key] || "").trim())) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), { status: 400, headers: { ...cors(origin), "Content-Type": "application/json" } });
    }

    const client = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { error } = await client.from("audit_leads").insert({
      business_name: String(body.business_name).slice(0, 200),
      industry: String(body.industry).slice(0, 100),
      team_size: String(body.team_size).slice(0, 50),
      current_tools: Array.isArray(body.current_tools) ? body.current_tools.slice(0, 20) : [],
      bottleneck: String(body.bottleneck).slice(0, 100),
      full_name: String(body.full_name).slice(0, 200),
      email: String(body.email).trim().toLowerCase().slice(0, 255),
      phone: String(body.phone).slice(0, 30),
      preferred_contact: String(body.preferred_contact || "email").slice(0, 20),
      source: String(body.source || "cross_site").slice(0, 200),
      utm_source: body.utm_source ? String(body.utm_source).slice(0, 200) : null,
      utm_medium: body.utm_medium ? String(body.utm_medium).slice(0, 200) : null,
      utm_campaign: body.utm_campaign ? String(body.utm_campaign).slice(0, 200) : null,
    });
    if (error) throw error;
    try {
      await notifyLeadAlert({
        business_name: body.business_name,
        industry: body.industry,
        team_size: body.team_size,
        current_tools: body.current_tools,
        biggest_bottleneck: body.bottleneck,
        full_name: body.full_name,
        email: body.email,
        phone: body.phone,
        preferred_contact_method: body.preferred_contact || "email",
        source: body.source || "cross_site",
        created_at: new Date().toISOString(),
      });
    } catch (alertError) {
      console.error("lead alert failed:", alertError);
    }
    return new Response(JSON.stringify({ ok: true }), { status: 201, headers: { ...cors(origin), "Content-Type": "application/json" } });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Unable to capture lead" }), { status: 500, headers: { ...cors(origin), "Content-Type": "application/json" } });
  }
});

async function notifyLeadAlert(lead: Record<string, unknown>) {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  if (!apiKey) {
    console.error("lead alert skipped: RESEND_API_KEY is not set");
    return;
  }
  const name = String(lead.full_name || "").trim();
  const business = String(lead.business_name || "").trim();
  const who = [name, business].filter(Boolean).join(" / ") || "unknown";
  const submitted = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    dateStyle: "medium",
    timeStyle: "long",
  }).format(new Date(String(lead.created_at || Date.now())));
  const text = [
    "A new drebuilds lead was saved.",
    "",
    `Submitted: ${submitted} (America/Chicago)`,
    `Full name: ${lead.full_name ?? "(none)"}`,
    `Business name: ${lead.business_name ?? "(none)"}`,
    `Email: ${lead.email ?? "(none)"}`,
    `Phone: ${lead.phone ?? "(none)"}`,
    `Preferred contact: ${lead.preferred_contact_method ?? "(none)"}`,
    `Industry: ${lead.industry ?? "(none)"}`,
    `Team size: ${lead.team_size ?? "(none)"}`,
    `Current tools: ${Array.isArray(lead.current_tools) ? lead.current_tools.join(", ") : "(none)"}`,
    `Biggest bottleneck: ${lead.biggest_bottleneck ?? "(none)"}`,
    `Source: ${lead.source ?? "(none)"}`,
    "",
    "Admin: https://www.drebuilds.online/admin",
  ].join("\n");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: Deno.env.get("LEAD_ALERT_FROM") || "Dre Builds <beth.t@example.com>",
      to: ["andrebrassfield@gmail.com"],
      subject: `New drebuilds lead: ${who}`,
      text,
    }),
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Resend rejected the alert (${response.status}): ${detail.slice(0, 300)}`);
  }
}
