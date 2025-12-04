export const aiOptimizations = [
  {
    title: "Summarize Interviews in Notebook LLM",
    description:
      "Upload transcripts to Notebook LLM to auto-tag themes, sentiment, and standout quotes for playback docs.",
    tools: ["Notebook LLM", "ChatGPT"],
    prompt:
      "Summarize these interview transcripts. List the top five themes, a representative quote for each, and suggested follow-up questions.",
    pricing: "internal" as const,
  },
  {
    title: "Draft Research Plans in Cursor",
    description:
      "Use Cursor to turn hypotheses, timelines, and stakeholder asks into polished research briefs with guardrails.",
    tools: ["Cursor", "ChatGPT"],
    prompt:
      "You are a UX researcher at Nubank. Draft a one-page research brief for [project goal], including objectives, methods, timeline, and success metrics.",
    pricing: "internal" as const,
  },
  {
    title: "Prototype Variations with Figma Make",
    description:
      "Feed insight summaries into Figma Make to auto-generate alternate flows or states for upcoming usability tests.",
    tools: ["Figma Make"],
    prompt:
      "Based on these usability issues, create three alternate navigation concepts highlighting the proposed changes.",
    pricing: "internal" as const,
  },
  {
    title: "Quant Analysis with Gemini",
    description:
      "Drop survey exports into Gemini to build quick pivot tables, confidence intervals, and narrative highlights.",
    tools: ["Gemini"],
    prompt:
      "Analyze this CSV of survey results. Surface three statistically interesting differences between segments and describe them in plain language.",
    pricing: "free" as const,
  },
  {
    title: "Polish Survey Questions with ChatGPT",
    description:
      "Paste draft questions into ChatGPT to catch bias, double-barreled wording, or unclear scales before launch.",
    tools: ["ChatGPT"],
    prompt:
      "Review these survey questions for clarity, neutrality, and scale consistency. Suggest improvements that keep them unbiased and concise.",
    pricing: "free" as const,
  },
]
