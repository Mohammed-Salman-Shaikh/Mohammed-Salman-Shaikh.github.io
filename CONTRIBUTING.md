# Contributing

How changes to this portfolio are made. The same rules apply to every change.

## Project
One static web page built only from resume.md.
Plain HTML and CSS, with a little JavaScript only where it is really needed.
No framework, no build step, no npm. It is hosted free on GitHub Pages,
so index.html stays in the root of the repo.

## Files
- resume.md: the only source of facts about me. Read it before every change.
- index.html: the page (semantic HTML: header, main, section, footer)
- style.css: all the styles
- Mohammed-Salman-Shaikh-Resume.pdf: the resume the Resume (PDF) buttons
  download. It never shows a phone number or home address.
- No other files unless there is a clear reason for them.

## Content rules
- Use only facts written in resume.md. No made-up companies, projects,
  numbers, dates, skills, awards, links or testimonials.
- If resume.md has no facts for a section, leave that section out.
  No placeholder text ("Lorem ipsum", "Coming soon").
- Keep numbers and results exactly as written in resume.md.
- Never use the em dash character in any text (page, README, resume.md).
  Use a comma, colon or full stop instead.
- No phone number, home address, date of birth or ID number on the page.
- Email, LinkedIn and GitHub links only if they are in resume.md.

## Design rules
- Mobile first: it must look right on a 360px-wide phone and on a laptop.
- System font stack, body text 16px or larger, good contrast.
- Works in light and dark mode (prefers-color-scheme).
- No external CSS or JS libraries, no CDN links, no web fonts,
  no images that are not in this repo.
- Section order, only where facts exist: Hero, About, Experience,
  Projects, Skills, Education, Contact.
- When style.css changes, bump the style.css?v=N query in index.html.

## Git
- Commits are authored and committed as:
  Mohammed Salman Shaikh <69892372+Mohammed-Salman-Shaikh@users.noreply.github.com>
- One small change per pull request, with a short description of what
  changed and why.
- Never add a dependency, framework or build tool.
- Never delete resume.md or this file.

## Before opening a pull request
- Run the tests: `node --test tests/*.js` (Node 18 or newer).
- Open index.html in a browser and check it on a narrow and a wide window.
