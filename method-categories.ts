export interface MethodCategory {
  name: string
  methods: string[]
  description: string
}

export const methodCategories: MethodCategory[] = [
  {
    name: "Qualitative",
    methods: [
      "In-Depth User Interviews",
      "Focus Group",
      "Breakfast with Customers",
      "Community (Research Panel)",
      "Diary Studies",
    ],
    description: "Deep understanding of user motivations, behaviors, and contexts",
  },
  {
    name: "Satisfaction",
    methods: ["NPS (Net Promoter Score)", "CSAT (Customer Satisfaction Score)", "CES (Customer Effort Score)"],
    description: "Measure user satisfaction and loyalty",
  },
  {
    name: "Usability",
    methods: ["SUS (System Usability Scale)", "CES (Customer Effort Score)", "Usability Testing"],
    description: "Evaluate ease of use and user experience quality",
  },
  {
    name: "PMF/Value",
    methods: ["Sean Ellis Test (PMF Survey)", "SEQ (Single Ease Question)", "Value Proposition Testing"],
    description: "Validate product-market fit and value proposition",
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
