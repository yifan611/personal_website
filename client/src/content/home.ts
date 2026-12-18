/** Homepage wording. Job and project entries stay in `draft/projects`. */

export type TextPart = string | { text: string; href: string };

export const home = {
  title: "Yifan Yang",
  description:
    "Yifan Yang turns business and customer questions into measurable problems, clearer decisions, and better products.",
  hero: {
    kicker: "AI  × Business × Data × Product",
    headline:
      "I turn business and customer questions into measurable problems, clearer decisions, and better products.",
    actions: [
      { label: "Selected work", href: "#work" },
      { label: "About", href: "/about" },
    ],
  },
  introduction:
    "I studied finance and brand management, then trained as a data analyst. Since 2023 the work has been in Stockholm: tracking and data quality, customer behaviour, and product and commercial questions. I’m interested in roles where that sequence stays intact.",
  now: {
    id: "now",
    currentTitle: "What I do now",
    previousTitle: "Previously",
    action: { label: "More about me", href: "/about" },
  },
  work: {
    id: "work",
    kicker: "Evidence",
    title: "Work you can open.",
    lead: [
      "Each line links to the page that says what I did, which tools I used, and what is still unpublished. The order follows the Stockholm work. Things I build myself are on ",
      { text: "Projects", href: "/projects" },
      ".",
    ] satisfies TextPart[],
  },
  approach: {
    id: "approach",
    kicker: "How I work",
    title: "From the question to something a team can use.",
    steps: [
      {
        name: "Frame",
        text: "Understand the decision or problem before analysing the data.",
      },
      {
        name: "Measure",
        text: "Decide what should be observed, and whether the signal can be trusted.",
      },
      {
        name: "Interpret",
        text: "Say what the evidence shows, and where it stops.",
      },
      {
        name: "Enable",
        text: "Put the result in a form the people acting on it can use.",
      },
    ],
  },
  exploring: {
    kicker: "Blog",
    title: "Questions I’m exploring.",
    lead: [
      "These are lines of inquiry, not published essays. ",
      { text: "Blog", href: "/notes" },
      " posts appear when a piece is written.",
    ] satisfies TextPart[],
    topics: [
      {
        title: "Analytics and decision quality",
        text: "How measurement choices shape the decisions a team can make.",
      },
      {
        title: "AI in analytical work",
        text: "Which parts of analysis AI can help with, and what still needs a person’s judgment.",
      },
      {
        title: "Customer context",
        text: "What behaviour sits behind a metric, and when the number is not enough.",
      },
      {
        title: "Product analytics",
        text: "How experimentation and product questions stay tied to a measurement you can defend.",
      },
    ],
  },
};
