/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content.
   Optional per item: href (an in-app '#/...' link) shown as "Open". Add an entry for every release,
   then bump APP_META.version, VERSION in sw.js, and "Latest version" in the footer / README. */
window.APP_CHANGELOG = [
  {
    version: '1.1.1',
    date: '2026-12-25',
    title: 'Two Labs items restored',
    summary: 'Two “Which category?” items are back in the wording that follows the book’s list of worthless core beliefs.',
    items: [
      { type: 'correction', text: 'Beliefs lab, Which category?: two worthless-category items again use the fuller wording from the book’s list of core beliefs (p. 33).', href: '#/labs/beliefs/category' }
    ]
  },
  {
    version: '1.1.0',
    date: '2026-12-25',
    title: 'Labs: practise the skills',
    summary: 'Short practice rounds on automatic thoughts and beliefs, and a studio where you build a case conceptualization piece by piece.',
    items: [
      { type: 'feature', text: 'Automatic thoughts lab: sort situation, thought and emotion; find the thought when a client is stuck; name the distortion; match each Socratic question to its purpose.', href: '#/labs/thoughts' },
      { type: 'feature', text: 'Beliefs lab: tell the levels of belief apart, name the category of a core belief, follow the downward arrow step by step, and decide whether to work on a belief now.', href: '#/labs/beliefs' },
      { type: 'feature', text: 'Conceptualization studio: build problem-based and strengths-based cases for Abe and two practice clients, and mark your own guesses with a “?”.', href: '#/labs/studio' },
      { type: 'feature', text: 'Blank diagram for your own practice. It stays on this device. Do not type anything that could identify a real person.', href: '#/labs/studio/blank' },
      { type: 'update', text: 'Every lab answer is explained with the book page, and items you miss wait under Try again.', href: '#/labs' },
      { type: 'correction', text: 'Tables with three or more columns, such as the cognitive distortions in Chapter 14, now show every column on a phone.', href: '#/c/14/guide/s8' },
      { type: 'update', text: 'How to Use has a new topic and tour for the Labs.', href: '#/how-to-use/labs' }
    ]
  },
  {
    version: '1.0.4',
    date: '2026-12-25',
    title: 'Wording checked against the book',
    summary: 'The cognitive distortions table and the advice on procrastination now follow the book more closely.',
    items: [
      { type: 'correction', text: 'Chapter 14: fuller definitions of the cognitive distortions, including what each one overlooks, and a clearer example of emotional reasoning.', href: '#/c/14/guide/s8' },
      { type: 'correction', text: 'Chapter 8: procrastination now includes how a therapist’s own example can help a client start.', href: '#/c/8/guide/s9' }
    ]
  },
  {
    version: '1.0.3',
    date: '2026-12-25',
    title: 'Chapters 19 to 22 and the appendices',
    summary: 'The whole book is now in the app: the last four chapters, Abe’s case write-up, the AWARE steps and restructuring early memories.',
    items: [
      { type: 'content', text: 'Chapter 19, Additional Techniques: emotion regulation, problem solving, decisions, graded tasks, exposure, role play and pie charts.', href: '#/c/19' },
      { type: 'content', text: 'Chapter 20, Imagery: ways to create positive images and to respond to distressing ones.', href: '#/c/20' },
      { type: 'content', text: 'Chapter 21, Termination and Relapse Prevention: spacing sessions, self-therapy, setbacks and booster sessions.', href: '#/c/21' },
      { type: 'content', text: 'Chapter 22, Problems in Therapy: how to find a problem, understand it and choose what to do.', href: '#/c/22' },
      { type: 'content', text: 'Appendix B: how a case write-up is built, with Abe as the example.', href: '#/c/102' },
      { type: 'content', text: 'Appendix C: the steps of the AWARE technique for anxiety.', href: '#/c/103' },
      { type: 'content', text: 'Appendix D: restructuring the meaning of early memories.', href: '#/c/104' },
      { type: 'feature', text: 'Appendices have their own guide, high yield, cards, quiz, PDF, slides and Listen, like the chapters.', href: '#/chapters' },
      { type: 'content', text: 'Tagalog concepts, phrases and a worked example for the new chapters and for Appendices C and D (draft, pending review).', href: '#/tagalog' }
    ]
  },
  {
    version: '1.0.2',
    date: '2026-12-25',
    title: 'Chapters 13 to 18',
    summary: 'Six more chapters: emotions, evaluating and responding to automatic thoughts, mindfulness, and identifying and modifying beliefs.',
    items: [
      { type: 'content', text: 'Chapter 13, Emotions: naming and rating emotions, and telling them apart from thoughts.', href: '#/c/13' },
      { type: 'content', text: 'Chapter 14, Evaluating Automatic Thoughts: Socratic questions, cognitive distortions, and what to do when a thought is true.', href: '#/c/14' },
      { type: 'content', text: 'Chapter 15, Responding to Automatic Thoughts: therapy notes, thought worksheets, and what to try when they do not help.', href: '#/c/15' },
      { type: 'content', text: 'Chapter 16, Integrating Mindfulness into CBT: before, during and after a mindfulness exercise, and the AWARE technique.', href: '#/c/16' },
      { type: 'content', text: 'Chapter 17, Introduction to Beliefs: core and intermediate beliefs, modes, and the downward arrow.', href: '#/c/17' },
      { type: 'content', text: 'Chapter 18, Modifying Beliefs: strengthening adaptive beliefs and ten ways to weaken negative ones.', href: '#/c/18' },
      { type: 'content', text: 'Tagalog concepts, phrases and a worked example for each new chapter (draft, pending review).', href: '#/tagalog' }
    ]
  },
  {
    version: '1.0.1',
    date: '2026-12-25',
    title: 'Chapters 7 to 12',
    summary: 'Six more chapters: activity scheduling, Action Plans, treatment planning, structuring sessions, problems in sessions and identifying automatic thoughts.',
    items: [
      { type: 'content', text: 'Chapter 7, Activity Scheduling: activity charts, ratings and testing predictions.', href: '#/c/7' },
      { type: 'content', text: 'Chapter 8, Action Plans: eleven kinds of items, eight ways to raise adherence, and what to do when a plan is not done.', href: '#/c/8' },
      { type: 'content', text: 'Chapter 9, Treatment Planning: the three phases, goal plans and choosing what to work on.', href: '#/c/9' },
      { type: 'content', text: 'Chapter 10, Structuring Sessions: the nine steps of a session, from mood check to feedback.', href: '#/c/10' },
      { type: 'content', text: 'Chapter 11, Problems in Structuring Sessions: from the problem to its likely cause and what to do.', href: '#/c/11' },
      { type: 'content', text: 'Chapter 12, Identifying Automatic Thoughts: ways to elicit thoughts and tell them apart from emotions and interpretations.', href: '#/c/12' },
      { type: 'content', text: 'Tagalog concepts, phrases and a worked example for each new chapter (draft, pending review).', href: '#/tagalog' },
      { type: 'correction', text: 'Fixed a hidden script error when the app was opened offline before the Listen player had been saved.' }
    ]
  },
  {
    version: '1.0.0',
    date: '2026-12-25',
    title: 'First release: Chapters 1 to 6',
    summary: 'The first six chapters of Judith Beck’s Cognitive Behavior Therapy: Basics and Beyond, 3rd edition. The other chapters follow in later updates.',
    items: [
      { type: 'content', text: 'Study guides for Chapters 1 to 6, with book pages, check-yourself questions, clinical tips, client cases and a skill checklist.', href: '#/chapters' },
      { type: 'feature', text: 'Pre-test and post-test for each chapter, so you can see how much you gained.' },
      { type: 'feature', text: 'High yield with Hide key facts, and PDFs as an answer key or a fill-in worksheet.', href: '#/high-yield' },
      { type: 'feature', text: 'Daily flashcard review that brings back what you find hard.', href: '#/review' },
      { type: 'feature', text: 'Quizzes that explain every option, ask how sure you were, and keep your mistakes until you fix them.', href: '#/quiz' },
      { type: 'feature', text: 'Present shows a chapter as slides, and Listen reads it aloud.' },
      { type: 'content', text: 'Tagalog concepts, phrases and a worked example for each chapter (draft, pending review).', href: '#/tagalog' }
    ]
  }
];
