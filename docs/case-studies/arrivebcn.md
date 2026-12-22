# ArriveBCN: A Paperwork Guide for People Moving to Barcelona

!!! info "Live, with a full set of BA artifacts"
    ArriveBCN is live at [arrivebcn.com](https://arrivebcn.com). The BA artifacts are done: functional specification, stakeholder map, personas, as-is journey map, BPMN process model, MoSCoW backlog, KPIs and user acceptance testing. The product keeps evolving as the backlog is worked through.

**Role:** Founder, analyst and builder (my own project) · **Tools:** MkDocs Material, GitHub Actions, Python · **BA techniques:** decision modelling, requirements traceability, change and impact monitoring, feedback loops

## The problem

Moving to Barcelona means a chain of procedures (NIE, padrón, TIE, social security, health card, tax) with dependencies between them. Official information is spread across city, regional and national websites, often out of date, and rarely says what order to do things in. Newcomers end up relying on forums and paid agencies.

## What I built

A free, bilingual (English and Spanish) guide with 20 guides, from the NIE and padrón to tax, renting, driving licences and starting a business, plus a planner that tells each person what they need and in what order.

## BA techniques behind it

### Decision modelling: the planner

Different newcomers need different procedures. I modelled the rules as a decision tree: the [planner](https://arrivebcn.com/planner/) asks 4 questions and returns a personal checklist, in order, with what to bring. It covers EU and non-EU citizens who will work, freelance, study or live on their own means, plus people who only need an NIE. Cases outside that scope are routed to a separate "Other situations" page instead of being forced into the model.

### Requirements traceability: every step has a source

Every step in every guide links to the official page it comes from and shows when it was last checked. Behind the scenes, a source register maps **42 official pages** to the guide that depends on each one, so any rule can be traced back to where it came from.

### Change and impact monitoring

Official pages change without notice. A workflow runs every morning:

```mermaid
flowchart TD
  A[Daily check] --> B[Download each of the<br/>42 official pages]
  B --> C{Text changed since<br/>last snapshot?}
  C -- No --> D[Nothing to do]
  C -- Yes --> E[Save new snapshot<br/>with dated history]
  E --> F[Open an issue: what changed<br/>and which guide is affected]
  F --> R{I review the change}
  R -- Rule, fee, form or deadline changed --> U[Update the guide and<br/>its Last checked date]
  R -- Wording or layout only --> X[Close the issue]
  B --> G{Unreachable<br/>3 days running?}
  G -- Yes --> H[Open an issue to<br/>check the source]
```

This turns "is our guide still right?" from a guess into a work queue: each change arrives with the exact lines added and removed and the guide that needs reviewing. A second daily check catches broken links.

In December 2026 I fixed the causes of 38 false alerts and added an AI step that drafts an impact note for each real change. See [the AI change-impact assistant](arrivebcn-ai-impact-assistant.md).

Later that month I triaged the open issue queue: 26 issues, of which only 2 needed action. The rest came from two process problems, so I fixed the process rather than just closing the issues:

- **Duplicate alerts:** the link checker opened a new issue every day, even when the only problem was a slow site. It now keeps one issue updated and only raises it for real errors. That cleared 13 duplicates.
- **Blocked sources:** one ministry site blocks automated checks, so 6 pages showed as "unreachable" every day. These are now checked by hand once a month instead.

Triage also turned up a real discrepancy: the guide and the official page show different prices for a transport pass. It's logged as an issue to check against the 2027 fare update.

### Feedback loop

Readers can report a mistake, a broken link or a situation the guides don't cover by email. Reports feed directly into guide updates. A "Was this helpful?" button on every guide is next in the [backlog](../business-analysis/arrivebcn/moscow-backlog.md#must-have).

## BA artifacts

- [x] [Functional specification for the planner](../business-analysis/arrivebcn-functional-spec.md): user stories with acceptance criteria, business rules, a 17-rule decision table, requirements and a traceability matrix
- [x] [Stakeholder map](../business-analysis/arrivebcn/stakeholder-map.md): newcomers, helpers and official bodies, backed by a 19-response survey
- [x] [User personas](../business-analysis/arrivebcn/personas.md) for the main newcomer types
- [x] [As-is journey map](../business-analysis/arrivebcn/journey-map.md) of a typical arrival, with pain points
- [x] [Process model in BPMN 2.0](../business-analysis/arrivebcn/process-model.md) of getting a TIE, with a downloadable .bpmn file
- [x] [MoSCoW-prioritised backlog](../business-analysis/arrivebcn/moscow-backlog.md) for the next features
- [x] [User acceptance testing](../business-analysis/arrivebcn/uat.md): 34 scripted tests against the spec, all passed, with sign-off
- [x] [KPIs](../business-analysis/arrivebcn/kpis.md): what success looks like and how it's measured

[Visit arrivebcn.com](https://arrivebcn.com){ .md-button .md-button--primary }
