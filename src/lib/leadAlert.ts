export type LeadAlertPayload = {
  id?: string | null;
  full_name: string;
  business_name: string;
  email: string;
  phone: string;
  preferred_contact_method: string;
  industry: string;
  team_size: string;
  current_tools: string[];
  biggest_bottleneck: string;
  source?: string | null;
  source_url?: string | null;
  utm_params?: unknown;
  referrer?: string | null;
  user_agent?: string | null;
  created_at?: string;
  company_website?: string;
};

export async function notifyLeadAlert(payload: LeadAlertPayload): Promise<void> {
  try {
    const response = await fetch("/api/lead-alert", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        company_website: payload.company_website || "",
        created_at: payload.created_at || new Date().toISOString(),
      }),
    });
    if (!response.ok) {
      console.error("lead alert request failed:", response.status);
    }
  } catch (error) {
    console.error("lead alert request failed:", error);
  }
}
