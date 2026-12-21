# Jiawei Yang — Mathematics Homepage

This is the source repository for `https://yjw05.github.io`. The website is hosted directly by GitHub Pages.

## Edit profile information

Edit [`profile.json`](profile.json):

- `name`: page title and author name
- `headlineEnglish`: main homepage heading
- `headlineSubtitle`: subtitle below the heading
- `about`: short biography, one bullet per item
- `email`: contact email

## Upload and list a preprint

1. Place the PDF beside the article HTML page under `papers/` or `notes/`.
2. Include the title, manuscript authors as credited, public abstract, and PDF link on the page. Set an absolute canonical URL and a citation PDF URL pointing to the PDF in the same directory.
3. Add the article page to the homepage and to [`sitemap.xml`](sitemap.xml). For a preprint, update [`papers.json`](papers.json) and the HTML list in [`index.html`](index.html). For an updated page, set its sitemap `lastmod` to the date of the substantive update.
4. Commit the changes and check the public HTML and PDF after GitHub Pages deploys.

Example paper entry:

```json
{
  "title": "Full paper title",
  "authors": "Jiawei Yang, A. Collaborator",
  "year": "2026",
  "venue": "Preprint",
  "pages": "11 pages",
  "pdf": "/papers/my-paper-2026.pdf",
  "url": "https://arxiv.org/abs/xxxx.xxxxx",
  "note": "",
  "abstract": "Paper abstract"
}
```

`venue`, `pages`, `pdf`, `url`, `note`, and `abstract` are optional. Use only letters, numbers, and hyphens in PDF filenames.

The website's [`manage.html`](manage.html) page links directly to the GitHub editors and upload page.

## Search engine submissions

- [Google Search Console](https://search.google.com/search-console): select the verified URL-prefix property `https://yjw05.github.io/`, submit `sitemap.xml` in Sitemaps, and use URL Inspection for specific priority pages.
- [Bing Webmaster Tools](https://www.bing.com/webmasters/): add the site or import the verified Search Console property, then submit `https://yjw05.github.io/sitemap.xml` under Sitemaps.
- [IndexNow](https://www.indexnow.org/documentation): after deploying, send the canonical URLs of added or updated pages to an IndexNow endpoint. The public verification file is at the site root.


## Paper repositories

### Preprints

- [The Arthur-Packet Support Equality for Real Reductive Groups](https://github.com/yjw05/the-arthur-packet-support-equality-for-real-reductive-groups) — Jiawei Yang
- [Dense Non-Archimedean Entire Curves on Kummer Surfaces](https://github.com/yjw05/dense-non-archimedean-entire-curves-on-kummer-surfaces) — Jiawei Yang
- [Projective Decomposition and Intersection Cohomology of Rigid Spaces](https://github.com/yjw05/projective-decomposition-and-intersection-cohomology-of-rigid-spaces) — Jiawei Yang
- [Steinness of Local Shimura Varieties of Abelian Type](https://github.com/yjw05/steinness-of-local-shimura-varieties-of-abelian-type) — Rein Janssen Groesbeek, Jiawei Yang
