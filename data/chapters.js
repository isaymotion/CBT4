/* The whole book, in order. Study content for a chapter lives in data/chNN.js (one file per chapter).
   A chapter counts as ready when its file is loaded; every other row shows as "coming".
   To add a chapter: 1) drop in data/chNN.js  2) add its script tag in index.html  3) add it to CORE in sw.js. Nothing changes here.
   Appendices work the same way (data/appB.js and so on): n above 100 keeps them after the chapters, and label is the letter shown. */
window.CBB_BOOK = {
  title: 'Cognitive Behavior Therapy: Basics and Beyond',
  edition: '3rd edition',
  author: 'Judith S. Beck',
  year: 2021,
  resources: 'https://beckinstitute.org/CBTresources',
  chapters: [
    { n: 1, title: 'Introduction to Cognitive Behavior Therapy', page: 1 },
    { n: 2, title: 'Overview of Treatment', page: 16 },
    { n: 3, title: 'Cognitive Conceptualization', page: 26 },
    { n: 4, title: 'The Therapeutic Relationship', page: 56 },
    { n: 5, title: 'The Evaluation Session', page: 71 },
    { n: 6, title: 'The First Therapy Session', page: 87 },
    { n: 7, title: 'Activity Scheduling', page: 117 },
    { n: 8, title: 'Action Plans', page: 135 },
    { n: 9, title: 'Treatment Planning', page: 160 },
    { n: 10, title: 'Structuring Sessions', page: 174 },
    { n: 11, title: 'Problems in Structuring Sessions', page: 192 },
    { n: 12, title: 'Identifying Automatic Thoughts', page: 210 },
    { n: 13, title: 'Emotions', page: 227 },
    { n: 14, title: 'Evaluating Automatic Thoughts', page: 239 },
    { n: 15, title: 'Responding to Automatic Thoughts', page: 260 },
    { n: 16, title: 'Integrating Mindfulness into CBT', page: 273 },
    { n: 17, title: 'Introduction to Beliefs', page: 282 },
    { n: 18, title: 'Modifying Beliefs', page: 303 },
    { n: 19, title: 'Additional Techniques', page: 322 },
    { n: 20, title: 'Imagery', page: 340 },
    { n: 21, title: 'Termination and Relapse Prevention', page: 353 },
    { n: 22, title: 'Problems in Therapy', page: 365 }
  ],
  appendices: [
    { n: 'A', title: 'CBT Resources', page: 377, href: 'https://beckinstitute.org/CBTresources', note: 'opens the Beck Institute resource page' },
    { n: 'B', title: 'Beck Institute Case Write-Up', page: 379 },
    { n: 'C', title: 'Steps in the AWARE Technique', page: 386 },
    { n: 'D', title: 'Restructuring the Meaning of Early Memories through Experiential Techniques', page: 387 }
  ]
};
