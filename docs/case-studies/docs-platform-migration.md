# Moving King's Game Engine Docs off Confluence

**Role:** DevRel Manager, King (Activision Blizzard) · **When:** 2023–2025 · **BA techniques:** business case, risk analysis, requirements elicitation, user personas, MoSCoW, process modelling, gap analysis, workshop facilitation, KPI tracking

!!! note "Context"
    King's internal game engine documentation is used by game teams in Barcelona, London, Stockholm and Berlin. I led the team responsible for it, which grew from 3 to 6 people while I was there.

!!! info "About the visuals"
    The diagrams and tables on this page are simplified recreations of the artifacts I used on the project. They show the shape of the work without any confidential detail.

## The problem

The documentation lived in Confluence, and the platform was holding it back. Users found it hard to search and navigate, the same questions kept reaching the help channels, and documentation wasn't built into the way engineering shipped releases.

## What I did

### 1. Built the case for change

I documented Confluence's shortfalls as a risk to the business and built the case for moving to a Docs-as-Code platform (GitHub and MkDocs). I backed it with evidence from CSAT scores, surveys and stakeholder analysis, so the decision was argued on data and not on preference.

### 2. Elicited and prioritised requirements

I met users and stakeholders across engineering and game teams to find out what they needed from the documentation. I:

- created **user personas** so content and navigation decisions were based on real user needs
- prioritised requirements with **MoSCoW**, so the team knew what had to ship first and what could wait

**Personas.** Four groups used the engine docs, with very different needs:

<div class="grid cards" markdown>

-   :material-code-braces: **Game developer**

    ---

    **Needs:** fast lookup of engine APIs, code samples, and release notes on what changed.

    **Frustration:** search didn't surface the right page, and docs lagged behind engine releases.

-   :material-palette: **Game artist**

    ---

    **Needs:** step-by-step workflows for the art tools, with screenshots.

    **Frustration:** pages written for engineers, and few task-based guides.

-   :material-tools: **Technical artist**

    ---

    **Needs:** the bridge between art and code: pipelines, shaders, scripting and tool set-up.

    **Frustration:** the information they needed was split between engineering and art pages.

-   :material-gamepad-variant: **Game designer**

    ---

    **Needs:** how to configure and tune gameplay features without writing code.

    **Frustration:** hard to tell which pages applied to their role.

</div>

<p class="fig-caption" markdown>**Figure 1. User personas:** the four main groups using the game engine docs.</p>

**MoSCoW prioritisation** of requirements for the new platform:

| Priority | Requirements |
|---|---|
| **Must have** | Search that finds the right page · Version control and review in Git · Every doc linked to a Jira ticket and following the docs-as-code process · Docs released alongside each engine release · Migration of about 1,300 pages · A clear structure and navigation |
| **Should have** | Standard templates · Feedback on every page · Usage analytics |
| **Could have** | AI-assisted drafting and review · A help-channel bot for recurring questions |
| **Won't have** | Further updates to the docs in Confluence |

<p class="fig-caption" markdown>**Figure 2. MoSCoW table:** requirements for the new documentation platform, by priority.</p>

### 3. Modelled the process and ran a gap analysis

I mapped the documentation process end to end in **workflow diagrams**, then ran a **gap analysis** across the library of about 1,300 pages. Based on that, I restructured the information architecture and built documentation into the **SDLC**, so docs moved with each release.

**As-is process (Confluence):** documentation wasn't part of the development process, so writers often found out about features late.

```mermaid
flowchart TD
  subgraph ENG[Engineering]
    A[Feature ships]
  end
  subgraph WR[Documentation]
    B[Writer hears late,<br/>often via Slack] --> C[Draft in Confluence] --> D[Review in comments<br/>or chat] --> E[Publish]
  end
  subgraph US[Game teams]
    F[Hit gaps or<br/>outdated pages] --> G[Ask in<br/>help channel]
  end
  A --> B
  E --> F
  G -.->|same questions<br/>repeat| B
  classDef pain fill:#c62828,stroke:#8e1b1b,color:#ffffff;
  class B,D,G pain;
```

<p class="fig-caption" markdown>**Figure 3. As-is process:** how a doc reached users before the change. Red steps are the main pain points.</p>

**To-be process (docs-as-code):** documentation built into the release cycle.

```mermaid
flowchart TD
  subgraph ENG[Engineering]
    A[Feature ticket<br/>in Jira] ~~~ R[Review in<br/>pull request]
  end
  subgraph WR[Documentation]
    B[Linked doc ticket] --> C[Draft in Markdown<br/>in GitHub]
    P[Merge and auto-publish<br/>with the release]
    U[Update docs]
  end
  subgraph US[Game teams]
    F[Find answer<br/>via search] --> FB[Page feedback and<br/>help-channel bot]
  end
  A --> B
  C --> R
  R --> P
  P --> F
  FB -->|recurring issues<br/>fixed at source| U
  classDef gain fill:#2e7d32,stroke:#1b5e20,color:#ffffff;
  class B,R,P,FB gain;
```

<p class="fig-caption" markdown>**Figure 4. To-be process:** documentation linked to features from the start and published with each release. Green steps are the main improvements.</p>

### 4. Rolled it out and closed the feedback loop

I ran feature-release **workshops** for game teams. A data-driven feedback loop and a help-channel bot dealt with recurring issues at the source, not one question at a time.

I also owned the **OKR strategy** for game engine documentation, aligning delivery with Product and Engineering.

## Results

<div class="stats" markdown>

<div class="stat" markdown>
<span class="stat-num">65% → 80%</span>
<span class="stat-label">Search and navigation satisfaction</span>
</div>

<div class="stat" markdown>
<span class="stat-num">−20%</span>
<span class="stat-label">Support tickets</span>
</div>

<div class="stat" markdown>
<span class="stat-num">50% → 70%</span>
<span class="stat-label">Stakeholder satisfaction</span>
</div>

</div>

## What I'd bring to a BA role

This project ran on the same steps a BA follows: make the case, find out what people actually need, prioritise it, map how work happens today and where the gaps are, deliver the change, then measure whether it worked. The subject happened to be documentation; the method transfers directly.

[More BA work: the Lirafin case study](../business-analysis/index.md){ .md-button }
