# M.E.T. Student Board website

The student board site for UC Berkeley's Management, Entrepreneurship & Technology
program: student stories, events, news, community photos and spotlights, and the
board roster.

It's a static Next.js site. There is no database and no login. All content is plain
files in `content/`, and images are in `public/images/`. To change the site, edit a
file, rebuild, and upload.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000, reloads as you edit
npm run build      # writes the finished site to ./out
npm run preview    # serves ./out at http://localhost:8099
```

## Edit content

| Section | Where | Notes |
| --- | --- | --- |
| Stories | `content/posts/<slug>.md` | The filename becomes the URL: `/blogs/<slug>/` |
| Story authors | `content/authors.json` | A post's `author:` must match an author `slug` |
| Story topics | `content/categories.json` | A post's `categories:` must use these slugs |
| Events | `content/events/*.md` | Copy `_example.md`. Past or upcoming is decided by the date at build time |
| News | `content/news.json` | `"kind": "press"` for coverage, `"kind": "board"` for announcements |
| Spotlights | `content/spotlights/*.md` | Copy `_example.md` |
| Photo wall | `content/gallery.json` | Listed in the order shown |
| Board roster | `content/board.json` | Roles, names, emails, and the group photo |

Files whose names start with `_` are templates and never published.

A story looks like this:

```md
---
title: "What's In My Bag?"
subtitle: "Optional second line"
date: 2026-03-06
author: cyriana-lara
excerpt: "One or two sentences for the story list."
cover: "/images/post-images/my-cover.png"
pullquote: "A short line copied word for word from the post. Shown on the homepage."
categories: [community]
---

The post, in Markdown. Images: ![what's in it](/images/post-images/photo.jpg)
```

Put new images in the matching folder under `public/images/` and refer to them by
path starting at `/images/...`. Phone photos should be upright and around 2000px on
the long side.

The build fails on purpose if a post names an author or category that doesn't exist.

## Publish to OCF

The site is served from the OCF account's `public_html` as static files.

```bash
SITE_URL=https://<your-vhost> npm run build
rsync -avz --delete out/ <account>@ssh.ocf.berkeley.edu:~/public_html/
```

`trailingSlash` is on so clean URLs such as `/blogs/` work on OCF's Apache. The OCF
"Hosted by" badge and the independence disclaimer in the footer are required by OCF.
Keep them.

## Design notes

- Every piece of type and UI uses Berkeley Blue (`#002676`) on white, like a
  one-color print job. Photos are the only other color.
- Gold (`#FDB515`) only marks interaction: text selection, keyboard focus, and the
  current page in the nav.
- Type: Schibsted Grotesk for headings and UI, Newsreader for reading.
- The homepage has one moving part, a rotating line from each story. It stays still
  for visitors who have turned on reduced motion.
- Tokens are in `app/globals.css`. Content loading is in `lib/content.ts`.
