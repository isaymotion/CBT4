/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content.
   Optional per item: href (an in-app '#/...' link) shown as "Open". Add an entry for every release,
   then bump APP_META.version, VERSION in sw.js, and "Latest version" in the footer / README. */
window.APP_CHANGELOG = [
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
