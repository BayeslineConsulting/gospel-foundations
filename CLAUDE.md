# Gospel Foundations: read this first

A static site for a Sunday School class (Latter-day Saints, ages 17 to 25) taught by Gage Cherry,
Brandon Huston and Richard LeDuc. Since December 29, 2026 the home page is Come, Follow Me 2027, and
everything for it is in `cfm-2027/` (index.html, lessons.js, verses.js, play.html for phones), copied to the
top of the site by build.js. The fall 2026 lessons described below are still up, starting at fall.html.
Old /2027 links redirect to the home page.
Richard wants unfinished lessons closed and the site out of search: build.js has a READY list of the dates that open
(add a date when he says that lesson is ready; previews show all), and vercel.json sends noindex on every page. Richard does not write code. He works from an iPhone and projects the lesson on a TV.

## How it fits together
`node build.js` writes `public/` (never commit it). Vercel runs the same command on every push.

- lessons.js: the 12 lessons at summary depth (dates, question, answer, verses, comparison, invitation, share sentence)
- deep.js: the long version of each segment, verse text and commentary, clips, photos
- quizzes.js: reviewed quizzes for Lessons 1 to 8. RIGHT ANSWER FIRST; the build moves it around.
  These replace the older `quiz:` entries for those lessons in lessons.js and deep.js.
- Lessons 9 to 12 quizzes: `quiz:` in lessons.js and deep.js, as [question, options, index of right one, note]
- final.js: the whole-class final, quiz.html?host=13
- build.js: every page template, including share.html and participate.html
- quizlive.js, assets/quiz-live.js, assets/quiz-live.css: the live quiz (TV: quiz.html?host=N, phones: ?l=N)
- assets/site.js, assets/site.css: timer, Present mode, scripture panel, on-page quiz, share page

## The phone app
`/app` (cfm-2027/app.html) helps people put the class site on their Home Screen. The icon and name come from
app.webmanifest and app-*.png. There is no offline copy on purpose, so everybody always gets the newest lesson.

The picture is a made-up photo (not a real place or real people) of Matthew 4:18-22. Richard picked it January 2, 2027.

## The tabs
Gospel Foundations, New Testament, Book of Mormon, Doctrine and Covenants, Old Testament: the TABS list in build.js.
This year's class is always the home page, so the phone app opens to it. Swap it every January.
The years on the later tabs are our guess from the Church's last four years. Check when the Church announces the next one.

## Live quiz database
Supabase project `gospel-foundations-quiz`. The page only calls the quiz_* functions; the tables are closed to the public.
THE PAGE AND THE DATABASE MUST SHIP TOGETHER. In December 2026 the database was upgraded and the page was not,
and phones locked up whenever someone tapped during the get-ready countdown.
The 2027 screen remembers its running quiz for five hours, so a closed tab picks up where it was (Dec 31, 2026).
db/2026-12-30-protect-running-quiz.sql is NOT live yet: put it in only after the launch-fixes page is live, and not on a Sunday.

## Rules for the content
- Never invent a quote, a date, a verse, or a video link. Check scripture word for word at churchofjesuschrist.org.
- Describe Catholic and Protestant beliefs the way those friends would, from their own sources.
- No em dashes. Plain, dry, direct sentences. Not sentimental.
- No on-page instructions such as "tap the plus sign". Answers stay hidden until opened.
- Quiz: the right answer is never obviously the longest, wrong answers are believable, and the note teaches something.

## Rules for the look
- The class timer stays top middle, on top of everything, at any zoom. Richard has asked for this more than once. Nothing
  may cover it (verse sheets included) and no heading may sit under it. Test it at pinch 1x and 2.5x on every step of a new lesson.
- Colors come from the variables at the top of site.css. Grays are tinted blue; gold is the only accent.
- Nothing scrolls sideways on a phone. No text under 14px. Honor prefers-reduced-motion.

## Before anything goes live
1. `node build.js` with no errors, then look at it at 400px, 1100px, and in Present mode at 1920x1080.
2. If the quiz changed, play a full game with one TV and two phones.
3. Push to a branch, send Richard the preview, and wait for him to say "go live" before touching main.
4. After main: check the Vercel deployment is Ready, then load the live page.

## Every push
`node scripts/site-check.mjs` must come back clean. It checks the safety items and the "looks AI-made" signs a computer can see. Never loosen it to pass; mark a true exception with `site-check ok: reason` on the line.
