const ALERT_TO = "andrebrassfield@gmail.com";
const ADMIN_URL = "https://www.drebuilds.online/admin";

export function formatChicagoTimestamp(value) {
  const date = value ? new Date(value) : new Date();
  const safe = Number.isNaN(date.getTime()) ? new Date() : date;
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    dateStyle: "medium",
    timeStyle: "long",
  }).format(safe);
}

function line(label, value) {
  if (value === null || value === undefined || value === "") return `${label}: (none)`;
  if (Array.isArray(value)) return `${label}: ${value.length ? value.join(", ") : "(none)"}`;
  if (typeof value === "object") return `${label}: ${JSON.stringify(value)}`;
  return `${label}: ${value}`;
}

export function buildLeadAlert(lead) {
  const name = String(lead.full_name || "").trim();
  const business = String(lead.business_name || "").trim();
  const who = [name, business].filter(Boolean).join(" / ") || "unknown";
  const submittedAt = formatChicagoTimestamp(lead.created_at);

  const text = [
    "A new drebuilds lead was saved.",
    "",
    line("Submitted", `${submittedAt} (America/Chicago)`),
    line("Lead id", lead.id),
    line("Full name", lead.full_name),
    line("Business name", lead.business_name),
    line("Email", lead.email),
    line("Phone", lead.phone),
    line("Preferred contact", lead.preferred_contact_method),
    line("Industry", lead.industry),
    line("Team size", lead.team_size),
    line("Current tools", lead.current_tools),
    line("Biggest bottleneck", lead.biggest_bottleneck),
    line("Source", lead.source),
    line("Source URL", lead.source_url),
    line("UTM params", lead.utm_params),
    line("Referrer", lead.referrer),
    line("User agent", lead.user_agent),
    "",
    `Admin: ${ADMIN_URL}`,
  ].join("\n");

  return {
    to: ALERT_TO,
    subject: `New drebuilds lead: ${who}`,
    text,
  };
}

export async function sendLeadAlert(lead, env = process.env) {
  const apiKey = env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("lead alert skipped: RESEND_API_KEY is not set");
    return { ok: false, skipped: true };
  }

  const message = buildLeadAlert(lead);
  const from = env.LEAD_ALERT_FROM || "Dre Builds <beth.t@example.com>";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [message.to],
      subject: message.subject,
      text: message.text,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Resend rejected the alert (${response.status}): ${detail.slice(0, 300)}`);
  }

  return { ok: true };
}
