export const aiOptimizations = [
  {
    title: "Generate Research Questions with AI",
    description:
      "Use ChatGPT or Claude to brainstorm research questions based on your problem statement. Ask: 'What questions should I ask users about [your topic]?'",
    tools: ["ChatGPT (Free)", "Claude (Free)", "Gemini (Free)"],
    prompt:
      "I'm researching [topic] for [audience]. What open-ended questions should I ask to understand their [behavior/needs/pain points]?",
    pricing: "free" as const,
  },
  {
    title: "Automated Interview Transcription",
    description:
      "Let AI transcribe your interviews automatically so you can focus on listening and asking follow-up questions.",
    tools: ["Whisper (Free)", "Otter.ai (Freemium)", "Descript (Freemium)"],
    prompt: "Upload audio/video files to get searchable transcripts within minutes.",
    pricing: "freemium" as const,
  },
  {
    title: "Qualitative Analysis & Theme Discovery",
    description:
      "Use AI to identify patterns and themes across interview transcripts. It can group similar responses and suggest categories.",
    tools: ["ChatGPT Advanced Data Analysis", "Claude Projects", "Dovetail AI"],
    prompt:
      "Analyze these interview transcripts and identify the top 5 recurring themes about [topic]. For each theme, provide supporting quotes.",
    pricing: "paid" as const,
  },
  {
    title: "Generate Personas from Research Data",
    description:
      "Feed your research findings into AI and ask it to create proto-personas with goals, pain points, and behaviors.",
    tools: ["ChatGPT (Free)", "Claude (Free)"],
    prompt:
      "Based on these user interviews, create 3 user personas. Include: name, age, goals, pain points, behaviors, and a quote that represents them.",
    pricing: "free" as const,
  },
  {
    title: "Survey Question Optimization",
    description:
      "Have AI review your survey questions to remove bias, fix double-barreled questions, and improve clarity.",
    tools: ["ChatGPT (Free)", "Claude (Free)"],
    prompt:
      "Review these survey questions for bias, clarity, and leading language. Suggest improvements: [paste questions]",
    pricing: "free" as const,
  },
  {
    title: "Create Research Summary Decks",
    description:
      "AI can help transform your findings into presentation slides with key insights, quotes, and recommendations.",
    tools: ["ChatGPT (Free)", "Gamma.app (Freemium)", "Beautiful.ai (Paid)"],
    prompt:
      "Turn these research findings into a 10-slide presentation deck outline with: title, key insight, supporting data, and recommendation for each slide.",
    pricing: "freemium" as const,
  },
  {
    title: "Sentiment Analysis at Scale",
    description: "Analyze hundreds of survey responses or reviews to understand overall sentiment and emotional tone.",
    tools: ["MonkeyLearn (Freemium)", "ChatGPT API", "Insight7 (Paid)"],
    prompt: "Analyze the sentiment (positive/negative/neutral) of these user responses and categorize them by theme.",
    pricing: "paid" as const,
  },
  {
    title: "Generate Interview Guide",
    description:
      "Create a structured interview guide with opening, main questions, and probes based on your research objectives.",
    tools: ["ChatGPT (Free)", "Claude (Free)"],
    prompt:
      "Create an interview guide for [research goal]. Include: opening script, 5-7 main questions, 2-3 probes per question, and closing.",
    pricing: "free" as const,
  },
]
