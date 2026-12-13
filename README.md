# Cyber-Tech Personal Portfolio Website

An original, multi-page personal portfolio website designed for an aspiring technology student focusing on Computer Science, Programming, Cybersecurity, Networking, and Academic Research.

## Pages Included
- `/` — **Home**: Full-screen hero with lightweight HTML Canvas binary rain (`0` and `1`), code-editor typing animation for the placeholder name (`Alex Morgan`), blinking terminal cursor, terminal status strip, introduction, and primary actions (`Explore My Work`, `Download CV`).
- `/about` — **About Me**: Editorial two-column layout covering professional introduction, educational background, design background, technology interests, learning philosophy, and career goals.
- `/skills` — **Skills & Expertise**: Categorized into A–F (CS Fundamentals, Programming, Database Management, Cybersecurity Fundamentals, Networking Fundamentals, Design & Creative Skills) with editable skill names and 5-stage qualitative learning indicators (no fake percentages).
- `/work` — **Selected Work & Labs**: Filterable coursework, lab prototypes, and study projects.
- `/research` — **Research & Publications**: Dedicated academic page with paper title, abstract, publication metadata, author info, DOI/URL placeholders, keywords, BibTeX citation box, and Research Paper PDF download.
- `/resume` — **Resume / CV**: Clean one-page CV preview with instant PDF download (`jsPDF`) and a print-friendly `@media print` stylesheet.

## Customizing Placeholders
Edit `src/data/portfolioData.ts` to customize your name, university, coursework, skill labels, project repositories, published research paper metadata, and resume details.

## Running Locally
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```
