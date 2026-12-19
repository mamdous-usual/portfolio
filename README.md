# `mamdous@localhost:~$`

My personal portfolio. It opens with a working terminal, then scrolls through
five chapters: about, education, skills, projects, contact.

**Live site:** [mamdous.dev](https://mamdous.dev)

## The design

The page starts in colour with the terminal, then goes back to the beginning
and picks colour up again as you scroll:

- **Chapter 01, About:** black and white, like an early Mac
- **Chapter 02, Education:** blue sky and a green hill, like a school computer lab
- **Chapter 03 and 04, Skills and Projects:** full colour
- **Chapter 05, Contact:** violet

## Try in the terminal

```text
help
about
skills
projects
neofetch
ls
social
```

On a phone, tap the buttons under the terminal instead of typing.

## Built with

- HTML, CSS and vanilla JavaScript. No framework, no build step.
- Archivo Black, Space Mono and Pixelify Sans, self-hosted in `fonts/`
- Inline SVG for icons and project illustrations

## Project layout

```text
.
├── index.html          # page content
├── css/style.css       # design tokens, windows, chapters, responsive rules
├── js/terminal.js      # commands and terminal behavior
├── js/main.js          # menu, scroll effects, contact form
├── fonts/              # woff2 files
└── favicon.svg
```

To add a terminal command, edit the `commands` object in `js/terminal.js`.

To change a project, edit its `<article class="win proj">` block in
`index.html`. Each one has an illustration (`.proj-art`) you can swap for a
screenshot: `<img src="img/shot.png" alt="">`.

## Contact

- **Email:** [mamdouslaskar@protonmail.com](mailto:mamdouslaskar@protonmail.com)
- **GitHub:** [mamdous-usual](https://github.com/mamdous-usual)
- **LinkedIn:** [mamdousahmedlaskar](https://linkedin.com/in/mamdousahmedlaskar)
- **X:** [mamdouslaskar](https://x.com/mamdouslaskar)
