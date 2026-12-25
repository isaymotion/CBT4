/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, backup, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app> (same skill). */
window.HOWTO = {
  prefix: 'cbab:v1:',
  restore: ['last'],   // tours open Chapter 1; put the reader's own place back afterwards
  quick: ['around', 'chapter', 'review', 'quiz', 'labs', 'display', 'backup'],
  topics: [
    {
      id: 'chapter', title: 'Study a chapter', summary: 'Pre-test, guide, check yourself, post-test',
      body: [
        'Tap **Chapters** and pick one. The appendices are at the end of the list and work the same way.',
        { steps: ['Start the **Pre-test**. It shows no answers, only the sections to look out for.', 'Read one section. Tap a dotted word to see what it means.', 'Answer the questions under **Check yourself**, then tap **Mark section as read**.', 'When you finish, take the **Post-test**. The guide shows how much your score changed.'] },
        '**Jump to a section** takes you straight to one part. On a wide screen the list stays beside the text; you can change that in **Aa**, under **Section list**.',
        'At the end of each guide, **Can you do this?** lists the skills to try. Tick one when you have really tried it.'
      ],
      tour: [
        { quick: true, home: true, target: ['.tabbar [data-tab="chapters"]', '#sidenav a[href="#/chapters"]'], title: 'Pick a chapter', text: 'Every chapter of the book is listed here, with your progress in each one.' },
        { quick: true, at: '#/c/1', target: '.toolbar', title: 'Everything for one chapter', text: 'Read the guide, then use the high yield, cards and quiz. Slide this row sideways for more.' },
        { at: '#/c/1', target: '.pp__row', title: 'Test before you read', text: 'Take the same questions before and after the chapter to see what you gained.' },
        { at: '#/c/1', target: ['.jump summary', '.jumpnav--side a'], title: 'Jump to a section', text: 'Go straight to the part you need instead of scrolling.' },
        { at: '#/c/1', target: '.chk__q summary', title: 'Check yourself', text: 'Answer in your head first, then open the question to compare.' },
        { at: '#/c/1', target: '.read-btn', title: 'Keep your place', text: 'Mark each section when you finish it. Home and Chapters show how far you are.' }
      ]
    },
    {
      id: 'review', title: 'Review with flashcards', summary: 'A few cards a day, spaced for you',
      body: [
        'Tap **Review**, then **Start review**. Cards that are due come first, then up to 20 new ones a day.',
        { steps: ['Read the question and say the answer.', 'Tap the card, or **Show answer**.', 'Rate yourself honestly: **Again**, **Hard**, **Good** or **Easy**.'] },
        '**Again** brings the card back in the same session. **Good** and **Easy** push it further into the future.',
        'Use **Concepts**, **Skills** and **Cases** to review one kind of card. Each chapter also has its own deck under **Cards**.'
      ],
      tour: [
        { quick: true, at: '#/review', target: '.today', title: 'Review a little each day', text: 'The app brings back the cards you find hard and leaves out the ones you know.' },
        { at: '#/review', target: 'main .filters', title: 'Choose a kind of card', text: 'Review only concepts, skills or client cases if you want to.' }
      ]
    },
    {
      id: 'quiz', title: 'Take a quiz and fix mistakes', summary: 'Every option is explained',
      body: [
        'Tap **Quiz** for a mixed round of ten questions, or open a chapter and tap **Quiz**.',
        'You can say how sure you are before you answer: **Guessed**, **Unsure** or **Sure**. This is optional, but being sure and wrong is the most useful thing to find out.',
        'After each answer you see why it is right and why every other option is wrong, with a link back to the guide.',
        'Questions you miss wait in **Mistakes** until you answer them right.'
      ],
      tour: [
        { quick: true, at: '#/quiz', target: 'main a[href="#/quiz/all"]', title: 'Test yourself', text: 'Ten questions a round, with the reason for every option.' },
        { at: '#/quiz', target: 'main a[href="#/mistakes"]', title: 'Fix your mistakes', text: 'Questions you miss wait here until you get them right.' }
      ]
    },
    {
      id: 'highyield', title: 'Use high yield and make a PDF', summary: 'Hide the key facts, or print them',
      body: [
        'Open a chapter and tap **High yield** for its must-know facts. **High yield** in the menu has every ready chapter on one page.',
        'Turn on **Hide key facts** and each bold fact becomes a blank. Say it, then tap the blank to check.',
        { steps: ['Go to the PDF box on the page.', 'Choose **A4** or **Letter**, then **Answer key** or **Fill-in worksheet**.', 'Tap **Create PDF** and look in your downloads.'] },
        'Each chapter’s **Tagalog** page has its own PDF too.'
      ],
      tour: [
        { at: '#/c/1/hy', target: '.switch', title: 'Hide key facts', text: 'Turn this on to blank out the bold facts, then tap a blank to check yourself.' },
        { at: '#/c/1/hy', target: '.pdf [data-act="pdf"]', title: 'Make a PDF', text: 'Print the answer key, or a worksheet with a line for every key fact.' }
      ]
    },
    {
      id: 'teach', title: 'Teach a chapter or listen to it', summary: 'Slides for a report, or read aloud',
      body: [
        'Open a chapter and tap **Present**. Choose **Short**, **Standard** or **Full**, then use the arrows, the keyboard or a swipe. Answers stay hidden until you go to the next step. **Exit** or Esc brings you back.',
        'The small screen icon beside a section title presents that section only. **Save as PowerPoint** makes a file you can edit.',
        '**Listen** reads the guide or the high-yield page aloud with your device’s voice. You can change the voice and speed in the player.',
        { note: 'Listen needs internet the first time you open the app. If there is no connection then, the button does not show.' }
      ],
      tour: [
        { at: '#/c/1', target: ['.toolbar a[href="#/c/1/present"]', { sel: '.toolbar', title: 'Present', text: 'Slide this row to the left and tap Present to show the chapter as slides.' }], title: 'Present', text: 'Shows the chapter as slides, ready for a report or a teaching session.' },
        { at: '#/c/1', target: '.listen-btn', optional: true, title: 'Listen', text: 'Reads this page aloud while you do something else.' }
      ]
    },
    {
      id: 'labs', title: 'Practise in the Labs', summary: 'Short drills and a case to build',
      body: [
        'Tap **Labs** in the menu or on Home. Each drill is a short round, and every answer is explained with the book page.',
        { steps: ['Pick a drill, for example **Sort it** or **Which level?**.', 'Choose your answer. You can also press A, B, C or D on a keyboard.', 'Read why, then tap **Next**. Items you miss wait under **Try again**.'] },
        'In **Name the distortion**, some items accept two answers, because the categories overlap.',
        'In the **Conceptualization studio**, put each piece of a case in its box. For the practice clients, also say whether a piece is still your guess and needs a “?”.',
        { note: '**Blank diagram** is for your own practice. Do not type anything that could identify a real person. It stays on this device, and it is included if you export a backup.' }
      ],
      tour: [
        { quick: true, at: '#/labs', target: '#lab-thoughts .row', title: 'Practise a skill', text: 'Each drill is a short round. Every answer is explained, with the book page.' },
        { at: '#/labs', target: '#lab-studio .row', title: 'Build a case', text: 'Put each piece of a case in its box, and mark your own guesses with a question mark.' }
      ]
    },
    {
      id: 'tagalog', title: 'Practise in Tagalog', summary: 'Concepts, phrases and an example',
      body: [
        'Tap **Tagalog** in the menu, or in a chapter’s row of tools.',
        'Each chapter has its concepts in Tagalog with a sentence you can say to a patient, phrases for the session, and a worked example in Tagalog and English.',
        { note: 'The Tagalog text is a draft, pending Dr. Navarro’s review. Adjust the wording to the person in front of you.' }
      ],
      tour: [
        { at: '#/tagalog', target: 'main a[href="#/c/1/tagalog"]', title: 'CBT in Tagalog', text: 'Open a chapter for its concepts, phrases and worked example.' },
        { at: '#/c/1/tagalog', target: '.tl2', title: 'Say it in your own words', text: 'Read the Tagalog aloud first, then check the English under it.' }
      ]
    }
  ]
};
