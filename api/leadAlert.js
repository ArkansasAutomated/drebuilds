const MAX_BODY_BYTES = 8000;

export function digitsOnly(value) {
  return String(value || "").replace(/\D/g, "");
}

export function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

export async function forwardWebhook(url, payload) {
  if (!url) return;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      console.error(JSON.stringify({ event: "webhook_rejected", status: response.status }));
    }
  } catch (error) {
    console.error(JSON.stringify({
      event: "webhook_failed",
      message: error instanceof Error ? error.message : "unknown",
    }));
  }
}

export function bodyTooLarge(body) {
  try {
    return JSON.stringify(body ?? {}).length > MAX_BODY_BYTES;
  } catch {
    return true;
  }
}

export function honeypotFilled(body) {
  const trap = body && typeof body === "object" ? body.company_website : "";
  return String(trap || "").trim().length > 0;
}

export function canForwardLead(lead) {
  const fullName = String(lead?.fullName || "").trim();
  const email = normalizeEmail(lead?.email);
  const phone = digitsOnly(lead?.phone);
  if (!fullName) return false;
  if (!email && !phone) return false;
  return true;
}

function summarizeNotes(fields) {
  const parts = [
    fields.industry && `Industry: ${fields.industry}`,
    fields.team_size && `Team size: ${fields.team_size}`,
    Array.isArray(fields.current_tools) && fields.current_tools.length
      ? `Tools: ${fields.current_tools.join(", ")}`
      : null,
    fields.biggest_bottleneck && `Bottleneck: ${fields.biggest_bottleneck}`,
    fields.preferred_contact_method && `Preferred contact: ${fields.preferred_contact_method}`,
    fields.source && `Source: ${fields.source}`,
    fields.source_url && `Source URL: ${fields.source_url}`,
    fields.referrer && `Referrer: ${fields.referrer}`,
  ].filter(Boolean);
  return parts.join(". ");
}

export function buildLeadPayload(body) {
  const fullName = String(body.full_name || body.fullName || "").trim();
  const email = normalizeEmail(body.email);
  const phoneDigits = digitsOnly(body.phone);
  const business = String(body.business_name || body.business || "").trim();

  const lead = {
    fullName,
    email,
    phone: phoneDigits,
    phoneDigits,
    business,
    notes: summarizeNotes(body),
    business_name: body.business_name || business,
    industry: body.industry || "",
    team_size: body.team_size || "",
    current_tools: Array.isArray(body.current_tools) ? body.current_tools : [],
    biggest_bottleneck: body.biggest_bottleneck || "",
    preferred_contact_method: body.preferred_contact_method || "",
    source: body.source || null,
    source_url: body.source_url || null,
    utm_params: body.utm_params || null,
    referrer: body.referrer || null,
    user_agent: body.user_agent || null,
    created_at: body.created_at || null,
    id: body.id || null,
  };

  return {
    event: "lead_received",
    receivedAt: new Date().toISOString(),
    source: "drebuilds.online/audit",
    lead,
  };
}
