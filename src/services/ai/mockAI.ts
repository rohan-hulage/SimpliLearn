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

  if (/power apps|powerplatform|power platform|pcf|component framework|custom control/.test(normalized)) {
    return {
      slug: 'what-is-pcf-in-power-platform',
      title: 'PCF in the Power Platform',
      category: 'Power Platform',
      description: 'Learn how Power Apps Component Framework lets developers build reusable custom controls.',
      readingTime: 7,
      color: 'lavender',
      icon: 'sparkles',
      visualization: 'pcf',
      explanation: 'PCF stands for Power Apps Component Framework. It lets developers create custom controls that can be used inside Microsoft Power Apps and Dynamics 365. A PCF control combines an interface, such as a slider or rating chart, with the app data it needs. Microsoft provides the control framework, while the developer decides how the control looks and behaves.',
      intermediate: 'PCF components are reusable code controls built with TypeScript and web technologies. They run inside model-driven apps and selected canvas-app surfaces, declare their inputs in a manifest, receive data and context from the host app, and raise updates so bound values remain synchronized.',
      advanced: 'The Power Apps Component Framework is a host-managed lifecycle and data-binding contract for custom controls. A control implements init, updateView, getOutputs, and destroy; the manifest describes properties and resource bundles; the platform supplies Context, DataSet, and device capabilities, while developer code remains responsible for DOM isolation, accessible rendering, and efficient updates.',
      analogy: 'A PCF control is like a custom dashboard instrument. Power Apps provides the dashboard and the data behind it, while the PCF component decides how that data looks and how users interact with it. A normal numeric field might show “4”; a custom PCF rating control could show four active stars.',
      steps: [
        'A maker connects a field or data source in a model-driven or canvas app.',
        'The developer defines properties, such as a value, label, and color, in the control manifest.',
        'The host app creates the PCF control and passes it the current value and user context.',
        'When the user changes the control, it sends the new value back to the app.',
        'The app saves or uses that value like it would for a standard control.',
      ],
      examples: [
        'A “customer health” control shows a score as a colored gauge instead of a plain number.',
        'A product selector presents searchable cards rather than a basic dropdown.',
        'A canvas app can use a custom signature pad and store the resulting image in a field.',
      ],
      takeaways: [
        'PCF means Power Apps Component Framework.',
        'It is used to create custom code components for Power Apps and Dynamics 365.',
        'The control communicates with the app through declared properties and host context.',
        'PCF replaces only the presentation and interaction layer when a standard control is not suitable.',
        'It requires development knowledge; a no-code maker does not need to build the component.',
      ],
      quiz: [
        {
          id: 'pcf-1',
          prompt: 'What is PCF primarily used for?',
          options: ['Building custom controls for Power Apps', 'Creating Microsoft 365 email rules', 'Replacing Dataverse databases'],
          answer: 0,
          explanation: 'PCF lets developers build reusable code controls for supported Power Apps experiences.',
          kind: 'multiple-choice',
        },
        {
          id: 'pcf-2',
          prompt: 'A PCF control can send a user’s new value back to the host app.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'A control implements output properties or notifications so the host app can update the bound value.',
          kind: 'true-false',
        },
        {
          id: 'pcf-3',
          prompt: 'A custom star-rating control receives a score of 4. What should it display?',
          options: ['Four highlighted stars', 'A complete rewrite of the database', 'A new Dataverse table'],
          answer: 0,
          explanation: 'The control renders the bound value in its own interface while keeping the underlying score as data.',
          kind: 'scenario',
        },
      ],
      related: ['What is Dataverse?', 'Canvas apps vs. model-driven apps', 'How do Power Apps controls communicate with data?'],
    }
  }

  if (/token|tokenization|bpe|subword/.test(normalized)) {
    return {
      slug: 'what-is-tokenization-in-llm',
      title: 'Tokenization in an LLM',
      category: 'Technology',
      description: 'See how an AI turns a sentence into small pieces it can read and predict.',
      readingTime: 6,
      color: 'lavender',
      icon: 'sparkles',
      visualization: 'tokenization',
      explanation: 'Tokenization is the step that prepares text for a language model. A sentence is split into smaller pieces called tokens. A token might be a whole word, part of a word, punctuation, or a space. The model works with these pieces instead of the original letters and words.',
      intermediate: 'A tokenizer applies learned split rules to raw text, producing token IDs from a finite vocabulary. Common words may use one token, while rare or unfamiliar words can be divided into several subwords.',
      advanced: 'Tokenization is a learned or rule-based mapping from Unicode text to a bounded vocabulary. Byte-pair encoding and SentencePiece-style models merge frequent character sequences, trading compression for an approximate, reversible representation.',
      analogy: 'Imagine cutting a sentence into LEGO-sized blocks. Whole words are big blocks, but unfamiliar words may need smaller blocks. The model combines what it learned from those blocks to predict what comes next.',
      steps: [
        'The model receives a sentence, such as “The curious cat is learning.”',
        'The tokenizer splits it into useful pieces, including “curious” and shorter parts of unfamiliar words.',
        'Each token is looked up as a number that represents a position in the model’s vocabulary.',
        'The model reads the token sequence and predicts the next most likely token.',
      ],
      examples: [
        'A common word like “learning” may become one token or a few familiar subword parts.',
        'In “tokenization”, the tokenizer may split the word into chunks it has seen often in training.',
        'Punctuation is often separate: “Hello!” becomes a word token and an exclamation mark token.',
      ],
      takeaways: [
        'LLMs receive tokens, not a sentence in the same way people read it.',
        'A token can be a word, part of a word, punctuation, or a space.',
        'Rare words usually create more tokens than common words.',
        'Token boundaries affect context limits, cost, and sometimes spelling behavior.',
      ],
      quiz: [
        {
          id: 'token-1',
          prompt: 'What happens during tokenization?',
          options: ['Text is split into smaller pieces for the model', 'Every word is translated into another language', 'The model is trained from scratch'],
          answer: 0,
          explanation: 'Tokenization converts text into pieces that the model can map to vocabulary entries.',
          kind: 'multiple-choice',
        },
        {
          id: 'token-2',
          prompt: 'Uncommon words may be split into several subword tokens.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Subword tokenizers break unfamiliar words into smaller pieces that appear in the vocabulary.',
          kind: 'true-false',
        },
      ],
      related: ['How do large language models predict text?', 'What is an embedding?', 'Why do context windows have limits?'],
    }
  }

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
