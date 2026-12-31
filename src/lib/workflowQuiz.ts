export const QUIZ_BUSINESS_OPTIONS = [
  "Home services or trades",
  "Dental or medical office",
  "Other local business",
] as const;

export const QUIZ_TIME_OPTIONS = [
  "Missed calls and slow replies",
  "Scheduling and reminders",
  "Following up on quotes or inquiries",
  "Paperwork, forms, and invoices",
  "Sorting email and messages",
] as const;

export const QUIZ_VOLUME_OPTIONS = [
  "Fewer than 10",
  "10 to 25",
  "26 to 50",
  "More than 50",
] as const;

export const QUIZ_CHANNEL_OPTIONS = ["Phone", "Website form or text", "Both"] as const;

export const QUIZ_AFTER_HOURS_OPTIONS = [
  "Calls go to voicemail",
  "Someone checks messages later",
  "We already have coverage",
] as const;

export const QUIZ_TEAM_OPTIONS = ["Just me", "2 to 5", "6 or more"] as const;

export type QuizAnswers = {
  business: (typeof QUIZ_BUSINESS_OPTIONS)[number];
  timeSink: (typeof QUIZ_TIME_OPTIONS)[number];
  volume: (typeof QUIZ_VOLUME_OPTIONS)[number];
  channel: (typeof QUIZ_CHANNEL_OPTIONS)[number];
  afterHours: (typeof QUIZ_AFTER_HOURS_OPTIONS)[number];
  team: (typeof QUIZ_TEAM_OPTIONS)[number];
};

export type WorkflowId =
  | "missed-calls"
  | "scheduling"
  | "follow-up"
  | "paperwork"
  | "inbox";

export type QuizResult = {
  workflowId: WorkflowId;
  title: string;
  summary: string;
  firstStep: string;
  weeklyHoursLow: number;
  weeklyHoursHigh: number;
  assumptions: string[];
  auditIndustry: string;
  auditBottleneck: string;
};

const VOLUME_MIDPOINT: Record<QuizAnswers["volume"], number> = {
  "Fewer than 10": 6,
  "10 to 25": 17,
  "26 to 50": 38,
  "More than 50": 60,
};

const MINUTES_PER_REQUEST: Record<WorkflowId, { low: number; high: number }> = {
  "missed-calls": { low: 6, high: 10 },
  scheduling: { low: 4, high: 8 },
  "follow-up": { low: 8, high: 14 },
  paperwork: { low: 10, high: 16 },
  inbox: { low: 5, high: 9 },
};

const WORKFLOWS: Record<
  WorkflowId,
  Omit<QuizResult, "weeklyHoursLow" | "weeklyHoursHigh" | "assumptions" | "auditIndustry" | "auditBottleneck">
> = {
  "missed-calls": {
    workflowId: "missed-calls",
    title: "Catch missed calls and reply while the request is still warm",
    summary:
      "When a call or form sits unanswered, the next shop or office often gets the job. A first workflow can log the request, send a short confirmation, and put a callback on someone's list.",
    firstStep:
      "Write down what happens today when a call is missed: who sees it, how fast they reply, and where the details get typed.",
  },
  scheduling: {
    workflowId: "scheduling",
    title: "Tighten scheduling, reminders, and reschedules",
    summary:
      "A lot of office time goes to booking, confirming, and chasing no-shows. A first workflow can send reminders, collect the missing detail, and flag appointments that need a person.",
    firstStep:
      "Pick one appointment type and list the messages your team sends before and after it.",
  },
  "follow-up": {
    workflowId: "follow-up",
    title: "Follow up on quotes and inquiries without relying on memory",
    summary:
      "Quotes and inquiries often stall because nobody owns the next message. A first workflow can remind the owner, send a useful check-in, and stop when the customer replies.",
    firstStep:
      "Count how many open quotes or inquiries are waiting on a second touch this week.",
  },
  paperwork: {
    workflowId: "paperwork",
    title: "Move forms, invoices, and intake packets with less retyping",
    summary:
      "Paper and PDF work slows the day when the same details get typed into more than one place. A first workflow can collect the file, pull the key fields, and hold uncertain items for a person to check.",
    firstStep:
      "Choose one document that arrives every week and list every place those details get copied.",
  },
  inbox: {
    workflowId: "inbox",
    title: "Sort the inbox so the right person sees the right message",
    summary:
      "Shared inboxes hide work. A first workflow can tag common requests, route them, and leave anything unusual for a person.",
    firstStep:
      "List the five messages that show up most often and who should own each one.",
  },
};

const TIME_TO_WORKFLOW: Record<QuizAnswers["timeSink"], WorkflowId> = {
  "Missed calls and slow replies": "missed-calls",
  "Scheduling and reminders": "scheduling",
  "Following up on quotes or inquiries": "follow-up",
  "Paperwork, forms, and invoices": "paperwork",
  "Sorting email and messages": "inbox",
};

const BOTTLENECK: Record<WorkflowId, string> = {
  "missed-calls": "Customer Follow-Up",
  scheduling: "Scheduling & Bookings",
  "follow-up": "Customer Follow-Up",
  paperwork: "Data Entry",
  inbox: "Customer Service",
};

function roundHours(value: number): number {
  return Math.max(0.5, Math.round(value * 2) / 2);
}

export function scoreQuiz(answers: QuizAnswers): QuizResult {
  let workflowId = TIME_TO_WORKFLOW[answers.timeSink];

  if (
    answers.afterHours === "Calls go to voicemail" &&
    (answers.channel === "Phone" || answers.channel === "Both") &&
    workflowId !== "paperwork"
  ) {
    workflowId = "missed-calls";
  }

  const volume = VOLUME_MIDPOINT[answers.volume];
  const minutes = MINUTES_PER_REQUEST[workflowId];
  const weeklyHoursLow = roundHours((volume * minutes.low) / 60);
  const weeklyHoursHigh = roundHours((volume * minutes.high) / 60);
  const workflow = WORKFLOWS[workflowId];

  const auditIndustry =
    answers.business === "Home services or trades"
      ? "Construction"
      : answers.business === "Dental or medical office"
        ? "Health & Wellness"
        : "Other";

  return {
    ...workflow,
    weeklyHoursLow,
    weeklyHoursHigh,
    auditIndustry,
    auditBottleneck: BOTTLENECK[workflowId],
    assumptions: [
      `Weekly request volume is treated as about ${volume} new requests, using the midpoint of "${answers.volume}".`,
      `Each request is assumed to take about ${minutes.low} to ${minutes.high} minutes of staff time today.`,
      "The estimate covers staff time on this one workflow. It is not a savings guarantee and it is not a quote.",
      answers.business === "Dental or medical office"
        ? "If patient information is involved, any later build would need compliant tools and agreements. This quiz does not assess HIPAA requirements."
        : "Actual time depends on your tools, staffing, and how complete each request is when it arrives.",
    ],
  };
}

export function isCompleteQuiz(answers: Partial<QuizAnswers>): answers is QuizAnswers {
  return Boolean(
    answers.business &&
      answers.timeSink &&
      answers.volume &&
      answers.channel &&
      answers.afterHours &&
      answers.team,
  );
}
