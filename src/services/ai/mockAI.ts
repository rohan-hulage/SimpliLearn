import { topics } from '../../data/topics'
import type { LearningTopic } from '../../types/learning'
import { learningPrompt } from './prompts'

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms))

export async function getLearningTopic(input: string): Promise<LearningTopic> {
  await wait(550)
  const normalized = input.trim().toLowerCase()
  const known = topics.find((topic) =>
    topic.title.toLowerCase() === normalized
    || topic.slug === normalized.replaceAll(' ', '-')
    || (topic.visualization === 'http' && /internet|website|http|dns/.test(normalized))
    || (topic.visualization === 'neural' && /machine learning|neural network|artificial intelligence/.test(normalized))
    || (topic.visualization === 'binary' && /binary search/.test(normalized))
    || (topic.visualization === 'solar' && /solar system|planets/.test(normalized)),
  )
  if (known) return known

  const title = input.trim().replace(/\s+/g, ' ').replace(/^./, (letter) => letter.toUpperCase())
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  if (!slug) throw new Error('Enter a topic to start learning.')
  void learningPrompt.replace('{{topic}}', title)
  return {
    slug,
    title,
    category: 'Explore',
    description: `A clear, beginner-friendly introduction to ${title}.`,
    readingTime: 5,
    color: 'mint',
    icon: 'sparkles',
    visualization: 'generic',
    explanation: `${title} can feel complicated at first, but the basic idea is simpler than it sounds. Think of it as a set of connected ideas that help explain how something works or why it matters. Start with the big picture, then connect each smaller piece to what you already know.`,
    intermediate: `${title} is easier to understand as a system of connected ideas. Identify its main parts, look at how they influence one another, and use an example to see where the concept applies.`,
    advanced: `${title} can be analyzed by defining its key components, the relationships between them, and the conditions under which the system behaves differently. Build a model, test it against examples, and refine the explanation where it falls short.`,
    analogy: `Imagine explaining ${title} to a curious friend using something familiar from everyday life. The details may differ, but the same simple pattern helps make the new idea easier to picture.`,
    steps: [`Start with the main question that ${title} helps answer.`, 'Notice the important parts and what each one does.', 'Follow how those parts affect one another.', 'Use a real example to check that the idea makes sense.'],
    examples: [`Look for ${title} in something you use or experience every day.`, `Compare two familiar situations and notice where ${title} appears.`, `Try explaining ${title} in one sentence, then add one useful detail.`],
    takeaways: [`${title} is easier to understand when broken into smaller ideas.`, 'Connect a new idea to something familiar.', 'Examples help turn an abstract explanation into something concrete.', 'Keep asking what each part does and why it matters.'],
    quiz: [
      { id: `${slug}-q1`, prompt: `What is a helpful first step when learning about ${title}?`, options: ['Understand the big picture', 'Memorize every detail immediately', 'Skip examples'], answer: 0, explanation: 'A clear big-picture model gives new details somewhere to fit.', kind: 'multiple-choice' },
      { id: `${slug}-q2`, prompt: 'Connecting a new concept to a familiar example can make it easier to understand.', options: ['True', 'False'], answer: 0, explanation: 'Analogies and practical examples connect unfamiliar ideas to existing knowledge.', kind: 'true-false' },
    ],
    related: [`A beginner's guide to ${title}`, `Real-world examples of ${title}`, `Common questions about ${title}`],
  }
}
