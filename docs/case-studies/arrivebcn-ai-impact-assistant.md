# ArriveBCN: An AI Change-Impact Assistant

**Role:** Product owner, analyst and builder (my own project) · **Tools:** GitHub Actions, Python, Claude API (Haiku) · **BA techniques:** root cause analysis, impact analysis, requirements traceability, KPI-driven improvement

## The problem

[ArriveBCN](arrivebcn.md) promises that every step in its guides is checked against the official source. To keep that promise, a GitHub Action checks 42 official government pages every morning and opens an issue when one changes.

By December 2026 the monitoring had stopped being useful. There were **45 open "Official page changed" alerts**, and most of them weren't real changes. Real changes, like Barcelona's public transport operator announcing its 2027 fares, were buried among them. That also put the project's own [KPI K6](../business-analysis/arrivebcn/kpis.md#accuracy) at risk: official changes reviewed within 7 days.

## Root cause first

Before adding AI, I analysed the open alerts to find out why they were firing. Three causes explained 38 of the 45:

| Cause | Pages | Alerts |
|---|---|---|
| The police website prints **today's date** on every page, so it "changed" daily | NIE, non-resident certificate | 23 |
| The Social Security website switches between **Spanish and English** from one day to the next, so every line looked different | Self-employed flat rate | 14 |
| A **file size** next to a download link changed when a PDF was re-saved | SEPE benefit page | 1 |

I fixed the monitor rather than the symptoms:

- It ignores "today's date" lines and file sizes.
- It skips a page when the site serves it in a different language from the saved copy.
- I cleaned the saved copies so the fix wouldn't trigger one last round of alerts, then closed the 38 noise alerts with a comment explaining the cause and the fix.

That left **7 alerts worth a person's attention**, including the 2027 fares.

## Then AI, for what's left

Rules can't tell whether a real change matters. So for each change, an AI step now drafts an impact note before the issue is opened.

```mermaid
flowchart TD
  A[Daily check finds a changed page] --> B[Look up the linked guide in sources.yml]
  B --> C[Find the planner steps that use that guide]
  C --> D[Claude reads the change, the guide and the steps]
  D --> E[Draft note: verdict, what changed,<br/>sections and steps affected, suggested edit]
  E --> F[Issue opened with the note and a<br/>substantive or cosmetic label]
  F --> G[I review it and decide]
```

<p class="fig-caption" markdown>**Figure 1. How a change becomes an issue with an impact note.**</p>

The design choices came from the project's own requirements:

- **Traceability does the heavy lifting.** Every official page is already linked to a guide, and every planner step to a guide, so the assistant knows exactly what a change could affect.
- **A person decides.** Nothing is published or edited automatically, in line with the [backlog](../business-analysis/arrivebcn/moscow-backlog.md#wont-have-this-time) and the lesson from my [AI publishing pipeline](ai-publishing-pipeline.md), where the review step didn't keep up.
- **It fails safe.** If the API is down or the key is missing, the issue opens as before, without a note.
- **It's cheap.** It uses Claude's smallest model and only sees pages that changed, so each note costs under a cent.

## Testing it on a real change, and fixing a misjudgement

I tested it on the real 2027 fares announcement before switching it on. The first version labelled it **cosmetic**: the page only announced the new fares, without listing them, and the rules said a change only counts if a rule or price changes.

But the ArriveBCN transport guide quotes 2026 prices, so the announcement means the guide needs checking. I added one rule to the prompt, that announced upcoming changes to rules or prices the guide quotes count as substantive, and ran the same test again.

| | First version | After the fix |
|---|---|---|
| **Verdict** | Cosmetic, medium confidence | Substantive, high confidence |
| **Guide sections affected** | Tickets and prices (2026) | Quick answer, Tickets and prices (2026), Discounts you may be able to get |
| **Suggested edit** | None | Check the 2027 fares page, update the prices in all three sections, then the "Content reviewed" date |

I checked the note against the guide: all three sections exist and quote 2026 prices. The assistant didn't invent any 2027 prices, because they weren't in the change.

## Result

- **Alerts are signal again:** 38 noise alerts closed, and the causes fixed so they don't come back.
- **Every real change now arrives triaged**, with what changed, what it affects and a draft edit, which makes the 7-day review target realistic.
- **A real to-do surfaced:** the transport guide needs the 2027 fares in January.

## See the code

The project is public on GitHub:

- [The AI step](https://github.com/james-glass1999/arrivebcn/blob/main/scripts/impact_notes.py) (`impact_notes.py`), including the prompt
- [The monitoring script](https://github.com/james-glass1999/arrivebcn/blob/main/scripts/watch_sources.py), with the noise filters
- [The daily workflow](https://github.com/james-glass1999/arrivebcn/blob/main/.github/workflows/watch-sources.yml)
