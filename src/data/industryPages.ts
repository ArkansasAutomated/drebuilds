export type IndustryPage = {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  intro: string;
  caution?: string;
  examples: { title: string; description: string }[];
  notAFit: string[];
  faq: { question: string; answer: string }[];
};

export const industryPages: IndustryPage[] = [
  {
    slug: "home-services",
    name: "Home services and trades",
    eyebrow: "Industry examples · Plumbing, HVAC, and trades",
    title: "AI workflows for plumbing, HVAC, and trade businesses",
    description:
      "Example workflows for plumbing, HVAC, and other trade businesses: missed-call capture, quote follow-up, scheduling, and job updates. Examples only, not client results.",
    intro:
      "Trade businesses lose time in the gaps between the phone, the truck, and the office. The examples below show the kind of work Dre can map and automate. They are illustrations, not case studies.",
    examples: [
      {
        title: "Missed-call capture",
        description:
          "A caller hangs up while the tech is on a job. The workflow logs the number, sends a short text that the shop received the request, and puts a callback on the office list.",
      },
      {
        title: "Quote follow-up",
        description:
          "An estimate goes out and then sits. The workflow reminds the owner after a set number of days, sends one useful check-in, and stops when the customer replies or books.",
      },
      {
        title: "Appointment reminders",
        description:
          "The day before a visit, the customer gets the arrival window and a way to reschedule. The office sees who confirmed and who needs a call.",
      },
      {
        title: "Job-complete updates",
        description:
          "When a job is marked done, the customer gets a completion note and the office gets a prompt to send the invoice or ask for a review.",
      },
    ],
    notAFit: [
      "Replacing a licensed tech's judgment on the job",
      "Sending messages that pretend a person already spoke with the customer",
      "Starting with a full software replacement before one workflow is working",
    ],
    faq: [
      {
        question: "Do we have to change field software?",
        answer:
          "Usually no. The first project often connects the phone, inbox, calendar, and the tools you already use. A replacement only comes up if the current system cannot support the workflow.",
      },
      {
        question: "Can this work if the owner is also in the field?",
        answer:
          "Yes. That is a common reason to start with missed calls and quote follow-up. The system should make the next action obvious when you get back to the truck or the office.",
      },
    ],
  },
  {
    slug: "dental-medical",
    name: "Dental and medical offices",
    eyebrow: "Industry examples · Front office workflows",
    title: "AI workflows for dental and medical office administration",
    description:
      "Example front-office workflows for dental and medical offices, with a clear note that patient data needs compliant tools and agreements. Not a claim of HIPAA compliance.",
    intro:
      "Dental and medical offices spend a lot of staff time on scheduling, reminders, intake packets, and insurance follow-up. The examples below are administrative illustrations. They are not clinical tools and they are not a compliance certification.",
    caution:
      "Patient data needs compliant tools and signed agreements before it moves through any AI or automation system. DREBUILDS does not claim HIPAA compliance. Any healthcare project would start by identifying what data is involved, which vendors can sign the required agreements, and what must stay with staff.",
    examples: [
      {
        title: "Appointment reminders",
        description:
          "Patients get a reminder with the appointment time and a way to confirm or ask to reschedule. Staff see exceptions instead of calling every name on the book.",
      },
      {
        title: "New-patient intake packets",
        description:
          "A new patient receives the forms list, returns missing items, and the front desk sees what is still outstanding before the visit.",
      },
      {
        title: "Recall and hygiene reminders",
        description:
          "The office can queue recall messages for people who are due, with staff reviewing the list before anything goes out.",
      },
      {
        title: "Insurance follow-up tasks",
        description:
          "When a claim needs a document or a callback, the workflow creates a task for the right person instead of leaving it in a shared inbox.",
      },
    ],
    notAFit: [
      "Diagnosing, treatment planning, or any clinical decision",
      "Putting patient records into a consumer chatbot",
      "Any workflow that would move protected health information without the right agreements in place",
    ],
    faq: [
      {
        question: "Are you HIPAA compliant?",
        answer:
          "No. DREBUILDS does not claim HIPAA compliance. Patient data needs compliant tools and agreements. If a project would touch that data, those requirements get reviewed before any build starts.",
      },
      {
        question: "What can an office automate first without touching charts?",
        answer:
          "Often the first step is administrative: reminders, intake completeness, or routing front-desk tasks. Even then, the office and its advisors decide what data is allowed to move.",
      },
    ],
  },
];
