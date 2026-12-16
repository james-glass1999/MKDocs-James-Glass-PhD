# James Glass, PhD: Business Analyst Portfolio

Source for **[jamesglassphd.com](https://jamesglassphd.com)**, my portfolio as a Business Analyst (IIBA ECBA) with 8 years in technical writing and documentation at King (Activision Blizzard).

The site is itself a working example of docs-as-code: written in Markdown, built with MkDocs Material, checked and deployed automatically by GitHub Actions.

## What's on the site

| Section | What it covers |
|---|---|
| **Home** | Who I am, results at King, where I can help, featured case studies, recommendations |
| **Case Studies** | Moving King's 1,300-page engine docs off Confluence · ArriveBCN (in progress) · AI publishing pipeline |
| **Business Analysis** | BABOK techniques applied to a real startup: stakeholder analysis, process modelling, risk and requirements, user stories |
| **Work Samples** | API references, Unity onboarding docs, SQL, Looker Studio dashboards, diagrams, client writing |
| **Experience** | Career history, recommendations, training, education |
| **Contact** | Contact form (Formspree), email, LinkedIn, CV download |

## How it's built

- **Content:** Markdown in `docs/`, site structure and theme settings in `mkdocs.yml`
- **Theme:** [MkDocs Material](https://squidfunk.github.io/mkdocs-material/) with custom styles (`docs/assets/stylesheets/`) and template overrides (`overrides/`) for the open-to-work banner and link previews
- **Diagrams:** Mermaid, rendered in the browser
- **Contact form:** Formspree, sent from the page without a reload (`docs/assets/js/`)

## Repository structure

```
docs/
  index.md               Home page
  case-studies/          Case studies
  business-analysis/     BA artifacts (Lirafin)
  work-samples/          Work samples overview
  api-examples/          API reference samples
  game-docs-example/     Unity onboarding docs sample
  sql-examples/          SQL samples
  dashboard/             Looker Studio dashboards
  examples/              Client writing
  background/            Experience, education, training
  references/            Recommendations
  contact.md             Contact page and form
  blog/                  Archived blog posts (not published)
  assets/                Images, CV, styles, scripts
  CNAME                  Custom domain
overrides/               Theme template overrides
mkdocs.yml               Site configuration and navigation
.github/workflows/       Build, deploy and blog automation
```

## Automation

| Workflow | What it does |
|---|---|
| `ci.yml` | On every push to `main`: builds the site in **strict mode** (any broken link or missing page stops the deploy), then publishes it to GitHub Pages |
| `ai-blog.yml` | Drafts a blog post with the Claude API. **Paused:** runs only when started by hand. See the [AI publishing pipeline case study](https://jamesglassphd.com/case-studies/ai-publishing-pipeline/) |

## Run it locally

```bash
pip install mkdocs-material
mkdocs serve
```

Then open http://127.0.0.1:8000.

## Domain

The site is served at `jamesglassphd.com` through GitHub Pages, set by `docs/CNAME` and the `cname` setting in `ci.yml`. The previous domain, `thewritingtimes.blog`, redirects to it.

## Contact

[jamesglassphd.com/contact](https://jamesglassphd.com/contact/) · [LinkedIn](https://www.linkedin.com/in/jamesglassphd)
