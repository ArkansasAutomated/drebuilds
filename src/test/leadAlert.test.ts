import { describe, expect, it, vi } from "vitest";
import {
  bodyTooLarge,
  buildLeadPayload,
  canForwardLead,
  digitsOnly,
  forwardWebhook,
  honeypotFilled,
} from "../../api/leadAlert.js";

const sample = {
  full_name: "Jordan Hale",
  business_name: "River Valley Plumbing",
  email: "Jordan@Example.com",
  phone: "(479) 555-0100",
  preferred_contact_method: "Phone Call",
  industry: "Construction",
  team_size: "2-5",
  current_tools: ["Google Workspace", "QuickBooks"],
  biggest_bottleneck: "Customer Follow-Up",
  source: "audit_page",
  source_url: "https://www.drebuilds.online/audit",
  utm_params: { utm_source: "facebook" },
  referrer: "https://facebook.com",
  user_agent: "test-agent",
  created_at: "2026-12-31T15:00:00.000Z",
};

describe("lead webhook payload", () => {
  it("builds the CRM payload with normalized contact fields", () => {
    const payload = buildLeadPayload(sample);
    expect(payload.event).toBe("lead_received");
    expect(payload.source).toBe("drebuilds.online/audit");
    expect(payload.lead.fullName).toBe("Jordan Hale");
    expect(payload.lead.email).toBe("jordan@example.com");
    expect(payload.lead.phone).toBe("4795550100");
    expect(payload.lead.phoneDigits).toBe("4795550100");
    expect(payload.lead.business).toBe("River Valley Plumbing");
    expect(payload.lead.notes).toContain("Construction");
    expect(payload.lead.notes).toContain("Customer Follow-Up");
    expect(payload.lead.industry).toBe("Construction");
    expect(payload.lead.current_tools).toEqual(["Google Workspace", "QuickBooks"]);
    expect(JSON.stringify(payload)).not.toContain("—");
  });

  it("strips phone numbers to digits", () => {
    expect(digitsOnly("(479) 555-0100")).toBe("4795550100");
  });

  it("does not forward when the name is missing or both email and phone are missing", () => {
    expect(canForwardLead({ fullName: "", email: "a@example.com", phone: "4795550100" })).toBe(false);
    expect(canForwardLead({ fullName: "Jordan Hale", email: "", phone: "" })).toBe(false);
    expect(canForwardLead({ fullName: "Jordan Hale", email: "a@example.com", phone: "" })).toBe(true);
  });

  it("treats a filled honeypot or oversized body as blocked", () => {
    expect(honeypotFilled({ company_website: "https://spam.test" })).toBe(true);
    expect(honeypotFilled({ company_website: "" })).toBe(false);
    expect(bodyTooLarge({ notes: "x".repeat(9000) })).toBe(true);
  });

  it("does not call fetch when the webhook URL is missing", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    await forwardWebhook(undefined, { event: "lead_received" });
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });
});
