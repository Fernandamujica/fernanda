export interface MethodCategory {
  name: string
  methods: string[]
  description: string
}

export const methodCategories: MethodCategory[] = [
  {
    name: "Qualitative/Discovery",
    methods: [
      "In-Depth User Interviews",
      "Focus Group Sprint",
      "Breakfast with Customers",
      "Community Research Panel",
      "Diary Studies",
    ],
    description: "Exploratory techniques to understand motivations, context, and emerging opportunities.",
  },
  {
    name: "Satisfaction",
    methods: ["NPS (Net Promoter Score)", "CSAT (Customer Satisfaction Score)", "CES (Customer Effort Score)"],
    description: "Standardized measures to track sentiment, loyalty, and customer effort.",
  },
  {
    name: "Usability",
    methods: ["SUS (System Usability Scale)", "CES (Customer Effort Score)", "Custom Usability Note"],
    description: "Lightweight assessments to understand ease of use across journeys and flows.",
  },
  {
    name: "PMF/Value",
    methods: ["Sean Ellis Test (PMF Survey)", "SEQ (Single Ease Question)", "Custom Utility Question"],
    description: "Signals that validate product-market fit, value perception, and utility.",
  },
]

export function getCategoryForMethod(methodName: string): MethodCategory | undefined {
  return methodCategories.find((category) => category.methods.includes(methodName))
}

export function getSubstitutesForMethod(methodName: string): string[] {
  const category = getCategoryForMethod(methodName)
  if (!category) return []

  return category.methods.filter((method) => method !== methodName)
}
