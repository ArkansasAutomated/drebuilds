import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { usePageMeta } from "@/hooks/usePageMeta";
import {
  QUIZ_AFTER_HOURS_OPTIONS,
  QUIZ_BUSINESS_OPTIONS,
  QUIZ_CHANNEL_OPTIONS,
  QUIZ_TEAM_OPTIONS,
  QUIZ_TIME_OPTIONS,
  QUIZ_VOLUME_OPTIONS,
  isCompleteQuiz,
  scoreQuiz,
  type QuizAnswers,
} from "@/lib/workflowQuiz";

const steps: {
  key: keyof QuizAnswers;
  label: string;
  options: readonly string[];
}[] = [
  { key: "business", label: "What kind of business do you run?", options: QUIZ_BUSINESS_OPTIONS },
  { key: "timeSink", label: "What eats the most time right now?", options: QUIZ_TIME_OPTIONS },
  { key: "volume", label: "About how many new requests come in each week?", options: QUIZ_VOLUME_OPTIONS },
  { key: "channel", label: "How do most requests arrive?", options: QUIZ_CHANNEL_OPTIONS },
  { key: "afterHours", label: "What happens after hours?", options: QUIZ_AFTER_HOURS_OPTIONS },
  { key: "team", label: "How many people handle this work?", options: QUIZ_TEAM_OPTIONS },
];

function formatEstimate(low: number, high: number) {
  if (high < 2) {
    const lowMin = Math.round(low * 60);
    const highMin = Math.round(high * 60);
    return `About ${lowMin} to ${highMin} minutes a week`;
  }
  const unit = high === 1 ? "hour" : "hours";
  return `About ${low} to ${high} ${unit} a week`;
}

const Quiz = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});

  usePageMeta({
    title: "Which workflow should you automate first? | DREBUILDS",
    description:
      "A short quiz for local business owners. See which workflow to automate first and a labeled estimate of staff time. No contact info required to view the result.",
    canonical: "https://www.drebuilds.online/quiz",
    schema: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Workflow first-step quiz",
      url: "https://www.drebuilds.online/quiz",
      applicationCategory: "BusinessApplication",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
  });

  const result = useMemo(
    () => (isCompleteQuiz(answers) ? scoreQuiz(answers) : null),
    [answers],
  );

  const current = steps[step];

  const choose = (value: string) => {
    const nextAnswers = { ...answers, [current.key]: value } as Partial<QuizAnswers>;
    setAnswers(nextAnswers);
    if (step < steps.length - 1) setStep(step + 1);
  };

  const auditHref = result
    ? `/audit?source=quiz&industry=${encodeURIComponent(result.auditIndustry)}&bottleneck=${encodeURIComponent(result.auditBottleneck)}`
    : "/audit";

  return (
    <PageShell>
      <main className="container mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
        <p className="section-label mb-4">// FIRST_WORKFLOW_QUIZ</p>
        <h1 className="text-3xl font-bold md:text-5xl">Which workflow should you automate first?</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Six questions. You see the result on this page. No name, email, or phone is required to view it.
        </p>

        {!result && current && (
          <section className="mt-10 border border-border bg-card p-6 md:p-8">
            <p className="font-mono text-xs text-primary">
              Question {step + 1} of {steps.length}
            </p>
            <h2 className="mt-3 text-2xl font-semibold">{current.label}</h2>
            <div className="mt-6 grid gap-3">
              {current.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => choose(option)}
                  className="border border-border bg-background px-4 py-4 text-left hover:border-primary"
                >
                  {option}
                </button>
              ))}
            </div>
            {step > 0 && (
              <button
                type="button"
                className="mt-6 text-sm text-muted-foreground hover:text-primary"
                onClick={() => setStep(step - 1)}
              >
                Back
              </button>
            )}
          </section>
        )}

        {result && (
          <section className="mt-10 space-y-6">
            <article className="border border-primary/40 bg-card p-6 md:p-8">
              <p className="font-mono text-xs text-primary">Suggested first workflow</p>
              <h2 className="mt-3 text-2xl font-semibold md:text-3xl">{result.title}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{result.summary}</p>
              <p className="mt-4 text-sm text-muted-foreground">
                A practical first step: {result.firstStep}
              </p>
            </article>

            <article className="border border-border bg-card p-6 md:p-8">
              <p className="font-mono text-xs text-primary">Time estimate</p>
              <p className="mt-3 text-3xl font-bold">
                {formatEstimate(result.weeklyHoursLow, result.weeklyHoursHigh)}
              </p>
              <p className="mt-3 text-muted-foreground">
                This is an estimate of staff time currently spent on this workflow, based on the answers you gave. It is not a promise of hours saved.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                {result.assumptions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to={auditHref}
                className="inline-flex items-center justify-center gap-2 bg-primary px-6 py-3 font-semibold text-primary-foreground"
              >
                Ask Dre to review this <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                className="border border-border px-6 py-3 font-semibold"
                onClick={() => {
                  setAnswers({});
                  setStep(0);
                }}
              >
                Start over
              </button>
            </div>
            <p className="text-sm text-muted-foreground">
              The audit form is optional. You can also call{" "}
              <a href="tel:+14792210524" className="text-primary">
                479-221-0524
              </a>
              .
            </p>
          </section>
        )}
      </main>
    </PageShell>
  );
};

export default Quiz;
