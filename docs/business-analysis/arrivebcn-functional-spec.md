# ArriveBCN Planner: Functional Specification

| Document | Details |
|---|---|
| **Product** | ArriveBCN "What do I need?" planner ([try it](https://arrivebcn.com/planner/)) |
| **Document type** | Functional specification (as built) |
| **Author** | James Glass |
| **Status** | v1.0, December 2026 |
| **Audience** | Developers, QA testers and anyone maintaining or rebuilding the planner |

!!! info "About this document"
    I built the ArriveBCN planner, then wrote this specification the way a Business Analyst would hand it to a delivery team. It documents the planner's behaviour as built, so it can be tested, maintained, translated or rebuilt without reading the code. Every rule below was checked against the live tool.

---

## 1. Overview

### 1.1 Problem

People moving to Barcelona face a chain of procedures (visa, padrón, NIE or TIE, Social Security, health card) where the order matters and the right set depends on their situation. Official information is spread across city, regional and national websites and rarely says what to do first.

### 1.2 Objective

Give each newcomer, in about a minute, a **personal, ordered checklist** of the procedures they need, with what to bring, where to go and links to the official source.

### 1.3 Scope

| In scope | Out of scope |
|---|---|
| EU, EEA and Swiss citizens, and non-EU citizens | Asylum seekers, people in the extraordinary regularisation, non-EU family members of EU citizens, British residents from before 2021, permit renewals |
| Working for a company, freelancing, remote work for a company abroad, studying, living on own means, NIE only | Booking appointments on the user's behalf |
| Barcelona procedures and offices | Other Spanish cities |
| English and Spanish | Catalan |

Situations outside scope are routed to the **Other situations** section on the planner page, each with an official link or a free advice service, not forced into the model. The same section carries general guidance that is not a step for everyone: renting, tax, children and schools, transport and driving licences.

### 1.4 Users

| User | Need |
|---|---|
| Newcomer, before arrival | Know what to prepare and in what order |
| Newcomer, after arrival | Track progress and find the next step |
| Partner, relocation adviser or employer | Share an accurate checklist with someone else |

### 1.5 User journey

```mermaid
sequenceDiagram
  actor N as Newcomer
  participant P as Planner
  participant B as Browser storage
  participant O as Official sites
  N->>P: Answer nationality and activity
  P->>P: Show or hide the visa and housing questions
  N->>P: Answer the remaining questions
  P->>P: Build the route from the decision table
  P->>B: Save answers
  P-->>N: Ordered checklist, first step open
  N->>O: Follow the official link, book and attend
  N->>P: Tick the step as done
  P->>B: Save ticks
  P-->>N: Progress updated, next step highlighted
```

<p class="fig-caption" markdown>**Figure 1. Sequence diagram:** the user journey, showing what the newcomer, the planner, browser storage and official sites each do.</p>

---

## 2. Assumptions and constraints

- **No account or login.** Answers and progress are stored only in the user's browser.
- **Accuracy depends on official sources.** Each step links to its official page, and those pages are monitored daily for changes (see the [ArriveBCN case study](../case-studies/arrivebcn.md)).
- **Two language versions** (English and Spanish) must behave identically.
- **Static site:** no server-side logic. All routing runs in the browser.

---

## 3. User stories and acceptance criteria

**US-01: Get my route**

*As a newcomer, I want to answer a few questions and see the procedures I need in order, so that I know where to start.*

- **AC-01.1** Given I have not answered all required questions, when I view the page, then I see "{answered} of {total} questions answered", a progress bar, and the next unanswered question highlighted.
- **AC-01.2** Given I have answered all required questions, when the last answer is selected, then my route appears immediately, titled "Your route: {n} steps", with no submit button.
- **AC-01.3** Given my route is shown, then each step shows its name, where it is done, a short description, what to bring, a tip, a link to the official source and, where one exists, a link to the full guide.

**US-02: Only see questions that apply to me**

*As a newcomer, I want to skip questions that don't apply, so the planner stays quick.*

- **AC-02.1** Given I choose "Outside the EU" and any activity except "Just need an NIE", then the question "Do you already have a Spanish visa or residence permit?" is shown as question 3, and "Where will you live?" becomes question 4.
- **AC-02.2** Given I choose "EU, EEA or Switzerland", then the visa question is hidden and "Where will you live?" is question 3.
- **AC-02.3** Given I choose "Just need an NIE", then both the visa and housing questions are hidden and my route appears after two answers.

**US-03: Get the right documents for my housing**

*As a newcomer renting a room, I want the padrón step to list the documents that apply to me.*

- **AC-03.1** Given I answer "My own rental contract", when I open the padrón step, then it asks for a rental contract of at least 3 months (or a recent rent receipt or utility bill).
- **AC-03.2** Given I answer "A room, or with someone else", when I open the padrón step, then it asks for signed authorisation from the tenant or owner plus a copy of their ID, and explains who can authorise.

**US-04: Track my progress**

*As a newcomer, I want to tick off steps and come back later, so that I don't lose track.*

- **AC-04.1** Given my route is shown, when I tick "Done" on a step, then the step is marked complete, the progress counter shows "{done} of {n} steps done", and the "Next step" label moves to the first unticked step, whose details open automatically.
- **AC-04.2** Given I have ticked steps, when I close the browser and return on the same device, then my answers and ticks are restored.
- **AC-04.3** Given I select "Clear ticks", then all ticks are removed and my answers are kept.
- **AC-04.4** Given I select "Start again", then all answers are cleared and focus returns to the first question.

Each step moves through these states:

```mermaid
stateDiagram-v2
  direction LR
  state "To do" as ToDo
  state "Next step (details open)" as Next
  state "Done" as Done
  [*] --> ToDo: route generated
  ToDo --> Next: becomes the first unticked step
  Next --> Done: user ticks Done
  ToDo --> Done: user ticks Done
  Done --> ToDo: user unticks, or selects Clear ticks
```

<p class="fig-caption" markdown>**Figure 2. State diagram:** how each step moves between To do, Next step and Done.</p>

**US-05: Share my checklist**

*As a newcomer, I want to copy my checklist, so that I can send it to a partner or keep it in my notes.*

- **AC-05.1** Given my route is shown, when I select "Copy checklist", then a plain-text list is copied with each step's number, name, place, official link and a [x] or [ ] for its status, and a "Checklist copied" message appears.
- **AC-05.2** Given the browser blocks clipboard access, then the message "Copy not allowed here" appears.

---

## 4. Business rules

### 4.1 Question display rules

| ID | Rule |
|---|---|
| BR-01 | Questions 1 (nationality) and 2 (activity) are always shown. |
| BR-02 | The visa question is shown only when nationality = non-EU **and** activity ≠ "Just need an NIE". |
| BR-03 | The housing question is shown for every activity except "Just need an NIE". |
| BR-04 | The route is generated only when all *shown* questions are answered. |

### 4.2 Routing decision flow

```mermaid
flowchart TD
  A[Q1 Nationality] --> B[Q2 Activity]
  B -->|Just need an NIE| N[Route: NIE → Digital certificate]
  B -->|Any other activity| C{Non-EU?}
  C -- Yes --> V[Q3 Visa already?] --> H[Q4 Where will you live?]
  C -- No --> H2[Q3 Where will you live?]
  H --> R[Build route from decision table]
  H2 --> R
  R --> S[Show ordered steps,<br/>housing-specific documents in padrón step]
```

<p class="fig-caption" markdown>**Figure 3. Flowchart (question flow):** which questions appear, depending on earlier answers.</p>

### 4.3 How a route is built

The planner adds steps in a fixed order, checking each condition in turn:

```mermaid
flowchart TD
  S([Answers complete]) --> A{Just need an NIE?}
  A -- Yes --> N[NIE → Digital certificate]
  A -- No --> B{Study or own means?}
  B -- Yes --> I[Add: Insurance]
  B -- No --> C
  I --> C{Non-EU without a visa?}
  C -- Yes, remote worker --> D[Add: SS cover, Nomad visa]
  C -- Yes, any other activity --> V[Add: Visa]
  C -- No --> P
  D --> P[Add: Padrón]
  V --> P
  P --> W{Employee or freelancer?}
  W -- Yes --> SS[Add: SS number]
  W -- No --> R
  SS --> R{Remote worker who is EU<br/>or already has a visa?}
  R -- Yes --> SC[Add: SS cover]
  R -- No --> E
  SC --> E{EU citizen?}
  E -- Yes --> E1[Add: Autónomo if freelancer,<br/>then Green NIE]
  E -- No --> E2[Add: TIE,<br/>then Autónomo if freelancer]
  E1 --> BK[Add: Bank account, optional]
  E2 --> BK
  BK --> F[Add: Digital certificate]
  F --> H{Study or own means?}
  H -- Yes --> HC[Add: Healthcare check]
  H -- No --> HT[Add: Health card]
```

<p class="fig-caption" markdown>**Figure 4. Flowchart (route-building logic):** how the planner adds each step to a route, in order.</p>

### 4.4 Routing decision table

The route depends on nationality, activity and visa status. Housing changes only the documents listed in the padrón step (BR-07), not the steps.

| Rule | Nationality | Activity | Visa already? | Route (in order) | Steps |
|---|---|---|---|---|---|
| R01 | EU/EEA/CH | Work for a company | n/a | Padrón → SS no. → Green NIE → Bank* → Digital cert → Health card | 6 |
| R02 | EU/EEA/CH | Freelance | n/a | Padrón → SS no. → Autónomo → Green NIE → Bank* → Digital cert → Health card | 7 |
| R03 | EU/EEA/CH | Remote for a company abroad | n/a | Padrón → SS cover → Green NIE → Bank* → Digital cert → Health card | 6 |
| R04 | EU/EEA/CH | Study | n/a | Insurance → Padrón → Green NIE → Bank* → Digital cert → Healthcare check | 6 |
| R05 | EU/EEA/CH | Own means | n/a | Insurance → Padrón → Green NIE → Bank* → Digital cert → Healthcare check | 6 |
| R06 | EU/EEA/CH | Just an NIE | n/a | NIE → Digital cert | 2 |
| R07 | Non-EU | Work for a company | Yes | Padrón → SS no. → TIE → Bank* → Digital cert → Health card | 6 |
| R08 | Non-EU | Work for a company | No | Visa → Padrón → SS no. → TIE → Bank* → Digital cert → Health card | 7 |
| R09 | Non-EU | Freelance | Yes | Padrón → SS no. → TIE → Autónomo → Bank* → Digital cert → Health card | 7 |
| R10 | Non-EU | Freelance | No | Visa → Padrón → SS no. → TIE → Autónomo → Bank* → Digital cert → Health card | 8 |
| R11 | Non-EU | Remote for a company abroad | Yes | Padrón → SS cover → TIE → Bank* → Digital cert → Health card | 6 |
| R12 | Non-EU | Remote for a company abroad | No | SS cover → Nomad visa → Padrón → TIE → Bank* → Digital cert → Health card | 7 |
| R13 | Non-EU | Study | Yes | Insurance → Padrón → TIE → Bank* → Digital cert → Healthcare check | 6 |
| R14 | Non-EU | Study | No | Insurance → Visa → Padrón → TIE → Bank* → Digital cert → Healthcare check | 7 |
| R15 | Non-EU | Own means | Yes | Insurance → Padrón → TIE → Bank* → Digital cert → Healthcare check | 6 |
| R16 | Non-EU | Own means | No | Insurance → Visa → Padrón → TIE → Bank* → Digital cert → Healthcare check | 7 |
| R17 | Non-EU | Just an NIE | n/a | NIE → Digital cert | 2 |

\* Bank account is shown with an **Optional** label.

**Key:** SS no. = Social Security number · SS cover = Social Security cover for remote workers (A1 certificate or Spanish registration) · Green NIE = EU resident registration certificate · TIE = foreigner ID card · Healthcare check = access to public healthcare without Social Security

### 4.5 Content rules

| ID | Rule |
|---|---|
| BR-05 | Steps appear in the order given by the decision table. Every route except NIE-only ends with the digital certificate and a healthcare step. |
| BR-06 | Students and people on their own means get "Healthcare check" in place of "Health card", because they are usually not covered by Social Security. |
| BR-07 | Padrón documents depend on housing: own rental contract → contract of at least 3 months; room → signed authorisation from the tenant or owner plus their ID. |
| BR-08 | The green NIE step's proof-of-activity document depends on activity (e.g. employer certificate for employees, enrolment and insurance for students). |
| BR-09 | Insurance requirements differ by nationality: EU students may use the European Health Insurance Card; non-EU applicants need a private policy with full cover, no co-payments and repatriation. |
| BR-10 | Steps that involve a visa or residence permit include a link to the 90/180-day stay calculator. |

---

## 5. Functional requirements

| ID | Requirement | Priority | Rules / stories |
|---|---|---|---|
| FR-01 | Show question 1 (nationality) and question 2 (activity) as single-choice options, with no answer preselected. | Must | BR-01, US-01 |
| FR-02 | Show or hide the visa and housing questions, and renumber them, according to the display rules. | Must | BR-02 to BR-04, US-02 |
| FR-03 | Generate the route from the decision table as soon as all shown questions are answered. | Must | §4.3, §4.4, US-01 |
| FR-04 | For each step, show its name, place, description, documents, tip, official link and guide link. | Must | BR-07 to BR-10, US-01, US-03 |
| FR-05 | Substitute housing-, activity- and nationality-specific content in the relevant steps. | Must | BR-07 to BR-09, US-03 |
| FR-06 | Let the user tick steps as done, update the progress count, and move the "Next step" label. | Should | US-04 |
| FR-07 | Save answers and ticks in the browser and restore them on return. | Should | US-04 |
| FR-08 | Provide "Clear ticks" and "Start again" controls. | Should | US-04 |
| FR-09 | Copy the route as a plain-text checklist. | Could | US-05 |
| FR-10 | Show a waiting panel with question progress and the next question before the route appears. | Could | US-01 |

---

## 6. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-01 | **Responsive:** two columns (questions, route) on wide screens; stacked below 860px wide. |
| NFR-02 | **Accessible:** each question uses a labelled group of radio buttons; motion is reduced for users who ask for it. |
| NFR-03 | **Private:** no answers leave the user's browser. |
| NFR-04 | **Resilient:** if browser storage is unavailable, the planner still works, without saving progress. |
| NFR-05 | **Bilingual:** the English and Spanish versions use the same rules and produce the same routes, and switching language keeps the user's answers. |
| NFR-06 | **Accurate:** every step links to an official source that is monitored daily for changes. |

---

## 7. Edge cases

| Case | Expected behaviour |
|---|---|
| User changes nationality from non-EU to EU after answering the visa question | Visa question hides; its answer no longer affects the route. |
| User changes activity to "Just need an NIE" | Visa and housing questions hide; route shows 2 steps. |
| User changes answers after ticking steps | Ticks are kept for any step that is still in the new route. |
| Clipboard access is blocked | "Copy not allowed here" message; nothing else changes. |
| Browser storage is disabled | Planner works; progress is lost on reload (NFR-04). |

---

## 8. Traceability matrix

| User story | Requirements | Business rules | Acceptance criteria |
|---|---|---|---|
| US-01 Get my route | FR-01, FR-03, FR-04, FR-10 | BR-01, BR-04, BR-05, BR-06 | AC-01.1 to AC-01.3 |
| US-02 Only relevant questions | FR-02 | BR-02, BR-03, BR-04 | AC-02.1 to AC-02.3 |
| US-03 Housing documents | FR-04, FR-05 | BR-07 | AC-03.1, AC-03.2 |
| US-04 Track progress | FR-06, FR-07, FR-08 | n/a | AC-04.1 to AC-04.4 |
| US-05 Share checklist | FR-09 | n/a | AC-05.1, AC-05.2 |

---

## 9. Open questions

Questions I would raise with stakeholders before the next release:

1. **Ticks across routes.** Ticks are stored per step, not per route, so a step ticked in one scenario stays ticked if the user switches to another route containing it. Is that the desired behaviour, or should changing a core answer prompt the user to keep or clear their ticks?
2. **EU remote workers.** EU citizens working remotely for a company abroad get "Social Security cover" but no "Social Security number" step. Confirm this matches the most common case, or whether a number step is needed when the employer registers in Spain.
3. **Non-EU users who already have a visa.** Students and people on their own means who already have a visa still see the insurance step first. Should it be marked as "check your existing cover" instead?
4. **Measuring success.** Which KPIs define success: routes generated, steps ticked, guide click-throughs, or reported errors? None are measured today, by design (NFR-03), so any metric would need a privacy-friendly approach.
5. **Scope growth.** Which out-of-scope group (for example, non-EU family members of EU citizens) should be modelled next, based on reader questions?
