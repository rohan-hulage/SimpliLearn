export type VisualizationKind = 'http' | 'neural' | 'binary' | 'solar' | 'tokenization' | 'pcf' | 'generic'
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced'
export type ExplanationLength = 'Short' | 'Detailed'

export interface QuizQuestion {
  id: string
  prompt: string
  options: string[]
  answer: number
  explanation: string
  kind: 'multiple-choice' | 'true-false' | 'scenario'
}

export interface LearningTopic {
  slug: string
  title: string
  category: string
  description: string
  readingTime: number
  color: string
  icon: string
  visualization: VisualizationKind
  explanation: string
  analogy: string
  steps: string[]
  examples: string[]
  takeaways: string[]
  quiz: QuizQuestion[]
  related: string[]
  intermediate?: string
  advanced?: string
}

export interface TopicHistory {
  slug: string
  title: string
  visitedAt: number
}
