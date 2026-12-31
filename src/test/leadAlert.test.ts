import { describe, expect, it } from "vitest";
import { buildLeadAlert, formatChicagoTimestamp } from "../../api/leadAlert.js";

describe("lead alert email", () => {
  it("builds the subject and includes every submitted field", () => {
    const alert = buildLeadAlert({
      id: "lead-1",
      full_name: "Jordan Hale",
      business_name: "River Valley Plumbing",
      email: "jordan@example.com",
      phone: "4795550100",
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
    });

    expect(alert.to).toBe("andrebrassfield@gmail.com");
    expect(alert.subject).toBe("New drebuilds lead: Jordan Hale / River Valley Plumbing");
    expect(alert.text).toContain("Jordan Hale");
    expect(alert.text).toContain("River Valley Plumbing");
    expect(alert.text).toContain("jordan@example.com");
    expect(alert.text).toContain("4795550100");
    expect(alert.text).toContain("Phone Call");
    expect(alert.text).toContain("Construction");
    expect(alert.text).toContain("Google Workspace, QuickBooks");
    expect(alert.text).toContain("Customer Follow-Up");
    expect(alert.text).toContain("https://www.drebuilds.online/admin");
    expect(alert.text).toContain("America/Chicago");
    expect(alert.text).not.toContain("—");
  });

  it("formats timestamps in America/Chicago", () => {
    const formatted = formatChicagoTimestamp("2026-12-31T15:00:00.000Z");
    expect(formatted).toMatch(/Dec 31, 2026/);
    expect(formatted).toMatch(/9:00:00/);
  });
});
