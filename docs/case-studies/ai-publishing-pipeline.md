# AI Publishing Pipeline: GitHub Actions + Claude API

**Role:** Designer and builder (personal project) · **Tools:** GitHub Actions, Anthropic Claude API, Python, MkDocs Material, GitHub Pages

## The goal

I wanted this site to publish regular articles with as little manual work as possible, without losing control over quality or consistency.

## Requirements

| Requirement | Why it mattered |
|---|---|
| Runs on a schedule with no manual steps | The point was to save time |
| Output matches the site's blog format (front matter, dates, excerpt marker) | Badly formatted posts break the site build |
| Each post is labelled as AI-assisted | Readers should know how content was made |
| Topics don't repeat | Repetition undermines the blog's credibility |
| The site never deploys if a post breaks the build | Protects the live site |

## How it works

```mermaid
flowchart TD
  A[Manual run<br/>monthly schedule paused] --> B[Read titles of<br/>existing posts]
  B --> C[Claude API drafts post<br/>avoiding those topics]
  C --> D{Duplicate<br/>title?}
  D -- Yes --> E[Stop the run]
  D -- No --> F[Add front matter,<br/>tags and AI label]
  F --> G[Commit to repo]
  G --> H[Strict MkDocs build]
  H --> I[Deploy to<br/>GitHub Pages]
```

<p class="fig-caption" markdown>**Figure 1. Pipeline flow:** how a post goes from a workflow run to the live site.</p>

1. A GitHub Actions workflow runs on demand. It used to run monthly; that schedule is now paused.
2. A Python step calls the Claude API with a prompt that sets the structure, length and topic rules.
3. The script turns the response into a blog post: title, date, post-specific tags, an "AI-assisted content" notice and an excerpt marker.
4. The post is committed back to the repository.
5. A second workflow builds the site in **strict mode**, so any broken link or bad file stops the deploy, then publishes to GitHub Pages.

## What went wrong, and how I fixed it

Running it for several months surfaced issues that I treated as defects against the requirements:

- **Duplicate H1 headings and broken excerpts:** fixed by moving the title into front matter and enforcing the excerpt marker in the prompt.
- **Topic repetition:** the model kept returning to the same themes, and two posts ended up with the same title. Root cause: the model had no memory of earlier posts. Fix: the workflow now reads every existing title, passes the list into the prompt, and stops the run if a duplicate still appears.
- **Access token stopped working:** the November run failed before it could read the repository, because the GitHub token it uses was no longer valid. Renewing the token fixed it. Lesson: scheduled jobs need someone watching for failures, and tokens need a renewal date.
- **Generic tags:** every post had the same three tags. The model now suggests 2–4 tags per post.
- **Review didn't keep up:** I only checked some posts before they went out. The original label said every post had been reviewed, which wasn't accurate, so I changed it. This is the main reason I paused the schedule: automation is only worth it if the review step is realistic.

## Where it stands

I've paused the monthly schedule and taken the AI-drafted posts off the site: for a portfolio, a few reviewed pieces are worth more than a steady feed. The pipeline itself still works and can run on demand.

## See it for yourself

The code and its run history are public on GitHub.

![GitHub Actions run history for the AI Blog Draft workflow: monthly scheduled runs from June to December 2026, all successful except one failed run on 1 November](../assets/case-studies/ai-pipeline-run-history.png)

<p class="fig-caption" markdown>**Figure 2. Run history:** the monthly runs in GitHub Actions. The 1 November run failed because the GitHub access token was no longer valid; after it was renewed, the December run succeeded.</p>


- [The workflow file](https://github.com/james-glass1999/MKDocs-James-Glass-PhD/blob/main/.github/workflows/ai-blog.yml): the GitHub Actions job, including the duplicate-title check. The API key is stored in GitHub Secrets, not in the code.
- [Run history](https://github.com/james-glass1999/MKDocs-James-Glass-PhD/actions/workflows/ai-blog.yml): every monthly run, including the failed one that led to a fix.
- [An example post it produced](https://github.com/james-glass1999/MKDocs-James-Glass-PhD/blob/main/docs/blog/posts/2026-10-01-ai-weekly-draft.md): the raw Markdown, with front matter, tags and the AI label.

## What it shows

The same loop I'd use as a BA: define requirements, build, observe real behaviour, trace each defect to its root cause, and change the process, not just the output.
