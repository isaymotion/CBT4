# CBT Basics and Beyond

A study app for psychiatry residents, built chapter by chapter from *Cognitive Behavior Therapy: Basics and Beyond*, 3rd edition (Judith S. Beck, 2021). Short name on the Home Screen: **CBT Basics**.

Plain HTML, CSS and JavaScript. No build step, no accounts, no tracking. It runs on GitHub Pages and works offline after the first visit.

**Version 1.1.0** adds the Labs: 90 practice items in eight drills (automatic thoughts and beliefs) and a conceptualization studio with six cases to build and a blank diagram. The whole book is in the app: Chapters 1 to 22 and Appendices B to D. Appendix A is a list of resources, so its row opens the Beck Institute resource page.

## What's in each chapter

- **Guide**: objectives, sections with book pages, tables, steps, examples and cautions, "Check yourself" questions, tap-to-define glossary words, clinical tips, client cases, and a "Can you do this?" checklist
- **Pre-test and post-test**: the same eight questions before and after reading, with the change in score. Pre-test misses do not go to Mistakes
- **High yield**: Hide key facts, and a PDF as an answer key or a fill-in worksheet, on A4 or Letter
- **Cards**: spaced repetition (SM-2: Again, Hard, Good, Easy)
- **Quiz**: ten questions a round, every option explained, optional confidence rating
- **Tagalog**: concepts, phrases and a worked example, with a PDF. Draft, pending Dr. Navarro's review
- **Present**: the guide as slides (Short, Standard, Full, or one section), with notes, a presenter window and PowerPoint export
- **Listen**: reads the guide or the high-yield page aloud

## Across the app

- Home with Continue, today's review and a tip of the day
- Daily review (all due cards and up to 20 new ones a day), mixed quiz, and a Mistakes pile that clears when you answer right
- High yield for all chapters with one PDF, glossary, clinical tips, Abe and Maria's story in chapter order, all skill checklists, Tagalog concept list
- Labs: short drills on automatic thoughts and beliefs, and a conceptualization studio (build a case from its pieces, or fill in a blank diagram that stays on the device)
- Search across chapters, sections, high yield, cards, questions, glossary, tips and Tagalog
- Section list beside the text on wide screens, or a "Jump to a section" bar (choice in Aa)
- How to Use guide with a tour, What's new, text size, light and dark, 12 colours, full screen
- Backup: export, import and undo. Everything saved is in the browser under `cbab:v1:`

## Files to upload

Upload everything in this folder, keeping the folders as they are.

```
index.html              page shell and script list
sw.js                   offline cache (bump VERSION on every publish)
offline-files.json      file list for the Offline copy panel (made by make_offline_list.py)
manifest.webmanifest
README.md
css/app.css             look and layout
css/present.css         slides (shared with Stahl, Kaplan and DSM-5-TR)
js/app.js               shell: menu, search, theme, history, backup, router
js/study.js             all study screens
js/labs.js              Labs: drills and the conceptualization studio
js/listen.js            turns this app's text into speech tracks
js/present.js           slide engine (shared; two changes, see below)
js/present-pptx.js      PowerPoint export (shared), with js/pptxgen.js (library)
js/pdf.js               PDF generator, with js/pdf-fonts.js (fonts)
js/skins.js             shared, do not change
js/offline.js           shared, do not change
js/tour.js              shared, do not change
data/chapters.js        the book's table of contents
data/ch01.js … ch22.js  study content, one file per chapter
data/appB.js … appD.js  Appendices B to D, same shape as a chapter
data/labs.js            Labs practice items and studio cases
data/howto.js           How to Use topics and tour steps
data/changelog.js       What's new
data/app-meta.js, hospital.js, strings.js
icons/                  app icons
```

`index.html` must be replaced whenever a chapter, icon or manifest link changes.

## Publish on GitHub Pages

1. Open the repository on GitHub and choose **Add file, Upload files**.
2. Drag in all the files and folders above, then **Commit changes**.
3. First time only: **Settings, Pages**, source **Deploy from a branch**, branch `main`, folder `/ (root)`, **Save**.
4. After a minute or two the app is at `https://isaymotion.github.io/CBT4/`.

## How to add a chapter

1. Put the new file in `data/`, for example `data/ch23.js`. It pushes one chapter object onto `window.CBB_CHAPTERS`, in the same shape as `data/ch01.js`.
2. Add its line in `index.html`, under the other chapter files: `<script src="data/ch23.js"></script>`
3. Add `'./data/ch23.js'` to `CORE` in `sw.js`.

The chapter list, cards, quizzes, glossary, search, Tagalog, PDFs, slides and Listen pick it up by themselves. Then do the release steps below. The About page counts the ready chapters by itself.

An appendix is a chapter object with `n` above 100 (102 for B, 103 for C, 104 for D) and a `label` with its letter. Its card and question ids use the letter (`cB-01`, `qB-01`).

## Every release

1. Add an entry at the top of `data/changelog.js`.
2. Set the same version in `data/app-meta.js` and `sw.js`, and update "Latest version" in `index.html`, `data/app-meta.js` and this file when the month changes.
3. Run `python scripts/make_offline_list.py <app>`, then `check_sw.py`, `check_design.py --browser` and `check_howto.py` from the app skills.

Storage keys start with `cbab:v1:` and cache names with `cbt4-`. All isaymotion apps share one address, so do not change either after release.

## Notes

- **Listen** loads the shared player from `https://isaymotion.github.io/isabella-voice/voice.js` when the app starts. It is optional: with no connection on a first visit the button does not show and everything else works. Later it comes from the offline cache, and the device voice needs no internet.
- **Present** uses the same engine as Stahl, Kaplan Study and DSM-5-TR. Two things differ: Exit does not leave the browser's full screen while the app's own full screen view is on, and titles can say "Appendix" instead of "Chapter".
- Card ids (`c1-01`), question ids (`q1-01`) and section ids (`s1`) hold people's progress. Do not renumber them after release.
- The official worksheets and session videos are at [beckinstitute.org/CBTresources](https://beckinstitute.org/CBTresources). The app describes them and does not copy them.

## Attribution

App created by Isabella Navarro, MD. Latest version December 2026. isaymotion@gmail.com

An independent study aid for psychiatry residents built from Cognitive Behavior Therapy: Basics and Beyond, 3rd edition (Judith S. Beck, 2021). Not affiliated with or endorsed by the author, Guilford Press or the Beck Institute. Not a substitute for the source book or for clinical judgment.
