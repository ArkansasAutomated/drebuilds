import { describe, expect, it } from "vitest";
import { isCompleteQuiz, scoreQuiz, type QuizAnswers } from "@/lib/workflowQuiz";

const base: QuizAnswers = {
  business: "Home services or trades",
  timeSink: "Following up on quotes or inquiries",
  volume: "10 to 25",
  channel: "Both",
  afterHours: "Someone checks messages later",
  team: "2 to 5",
};

describe("scoreQuiz", () => {
  it("recommends follow-up when that is the main time sink", () => {
    const result = scoreQuiz(base);
    expect(result.workflowId).toBe("follow-up");
    expect(result.weeklyHoursLow).toBeGreaterThan(0);
    expect(result.weeklyHoursHigh).toBeGreaterThanOrEqual(result.weeklyHoursLow);
    expect(result.assumptions.join(" ")).toMatch(/not a savings guarantee/i);
  });

  it("prioritizes missed calls when phones go to voicemail after hours", () => {
    const result = scoreQuiz({
      ...base,
      timeSink: "Scheduling and reminders",
      channel: "Phone",
      afterHours: "Calls go to voicemail",
    });
    expect(result.workflowId).toBe("missed-calls");
    expect(result.auditIndustry).toBe("Construction");
  });

  it("keeps paperwork as the first workflow even with voicemail", () => {
    const result = scoreQuiz({
      ...base,
      timeSink: "Paperwork, forms, and invoices",
      afterHours: "Calls go to voicemail",
    });
    expect(result.workflowId).toBe("paperwork");
  });

  it("adds a patient-data caution for dental or medical offices", () => {
    const result = scoreQuiz({
      ...base,
      business: "Dental or medical office",
    });
    expect(result.auditIndustry).toBe("Health & Wellness");
    expect(result.assumptions.join(" ")).toMatch(/does not assess HIPAA/i);
  });

  it("requires every answer before scoring", () => {
    expect(isCompleteQuiz({ business: "Other local business" })).toBe(false);
    expect(isCompleteQuiz(base)).toBe(true);
  });
});
