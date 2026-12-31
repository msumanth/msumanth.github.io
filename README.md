# Sumanth Madireddy · personal website

A small static site built with [Eleventy](https://www.11ty.dev/). Pages are plain templates, blog posts are Markdown files, and GitHub Pages hosts it for free.

## Run it on your computer

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
npm install
npm start
```

Open http://localhost:8080. The page reloads as you edit files.

## Where things live

| What | File |
|---|---|
| Name, email, LinkedIn, GitHub | `src/_data/site.json` |
| Projects | `src/_data/projects.json` |
| Experience timeline (About page) | `src/_data/experience.json` |
| Home page | `src/index.njk` |
| About page text | `src/about.njk` |
| Contact page | `src/contact.njk` |
| Blog posts | `src/posts/*.md` |
| Colors, fonts, layout | `src/assets/css/style.css` (colors are at the top) |
| Headshot | `src/assets/img/headshot.svg` (see below) |

## Add your headshot

1. Save your photo as `src/assets/img/headshot.jpg`. A portrait crop around 960 × 1200 px works best.
2. In `src/index.njk` and `src/about.njk`, change `headshot.svg` to `headshot.jpg`.

## Write a blog post

1. Copy `post-template.md` into `src/posts/` and rename it, for example `src/posts/2027-01-15-evaluating-agents.md`.
2. Edit the title, date and description at the top, and write the post below in Markdown.
3. Delete the `draft: true` line when it's ready to appear on the site.

The file name, without the date, becomes the address: `/blog/evaluating-agents/`. Posts are listed newest first on the Writing page, and the latest three appear on the home page.

## How the contact form works

The form doesn't send anything itself. When a visitor presses the button, it opens their own email app with a new message to you, with the subject and message already filled in. They press send there. No server or third-party service is involved. The code is in `src/assets/js/contact.js`.

## Visit tracking

Visits are counted with [GoatCounter](https://www.goatcounter.com/), which is free for personal sites, uses no cookies and doesn't need a cookie banner. Each page loads a small script that records the page, the referring site, the browser and the country. The contact form also records a `contact-email` event when someone presses its button.

- Your dashboard: `https://<code>.goatcounter.com`, where `<code>` is the `goatcounter` value in `src/_data/site.json`.
- To turn tracking off, set `"goatcounter": ""` in `src/_data/site.json`.
- Visits from `localhost` are not counted.

## Going live on GitHub Pages (when you're ready)

Nothing is published yet. When you want the site online:

1. On GitHub, create a new **public** repository named **`msumanth.github.io`**. That name gives you the address `https://msumanth.github.io`. Any other name works too, and the site will be at `https://msumanth.github.io/<repo-name>/`.
2. Push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "First version of my site"
   git branch -M master
   git remote add origin https://github.com/msumanth/msumanth.github.io.git
   git push -u origin master
   ```
3. In the repository, go to **Settings → Pages**, and under **Build and deployment → Source** choose **GitHub Actions**.
4. Open the **Actions** tab. The "Build and deploy to GitHub Pages" workflow runs on every push to `master`. When it turns green, your site is live (the first time can take a minute or two).

From then on, publishing a change is just: edit, commit, push.

**Custom domain (optional):** in **Settings → Pages → Custom domain**, enter your domain and follow GitHub's DNS instructions. Then update `url` in `src/_data/site.json`.

## Hiding a project

In `src/_data/projects.json`, add `"hidden": true` to a project to keep it off the site, and remove that line to show it again.
