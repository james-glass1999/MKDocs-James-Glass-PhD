# ArriveBCN: User Acceptance Testing

**Project:** [ArriveBCN](https://arrivebcn.com) · **Artifact:** UAT plan and results · **Version:** 1.0, December 2026 · **Author:** James Glass

## Purpose

This document checks the planner against its requirements: every rule in the decision table and every acceptance criterion in the [functional specification](../arrivebcn-functional-spec.md). It closes the loop from requirement to test to sign-off.

![The ArriveBCN planner with four questions answered on the left and a 7-step route on the right, starting with "Get your visa or residence permit"](../../assets/ba/planner-route-r08.png)

<p class="fig-caption" markdown>**Figure 1. The planner under test:** route R08 (passport from outside the EU, working for a company, no visa yet, own rental contract). The four answers give a 7-step route, as the decision table expects. This is test TC-R08 below.</p>

## Plan

| | |
|---|---|
| **In scope** | The planner ("What do I need?" tool): all 17 decision-table routes (FR-01 to FR-04) and all 14 acceptance criteria (US-01 to US-05) |
| **Out of scope** | The content of the guides, translations, and performance (NFRs are checked separately) |
| **Version tested** | The planner as deployed on 22 December 2026 (code last changed 16 December, commit 8c1cb4e) |
| **Environment** | Chromium (desktop, 1280 px) and a mobile viewport (390 px), with browser storage cleared before each test |
| **Method** | Each test was scripted with Playwright, a browser automation tool, so it clicks the answers the way a user does and reads what appears on screen. Scripting makes the tests repeatable after every change. |
| **Entry criteria** | Spec approved; planner deployed |
| **Exit criteria** | All tests run; every failure either fixed or logged as a known issue with an owner |
| **Sign-off** | Product owner (James Glass) |

## Results at a glance

| Test set | Tests | Passed | Failed |
|---|---|---|---|
| Decision-table routes | 17 | 17 | 0 |
| Acceptance criteria | 14 | 14 | 0 |
| Extra checks | 3 | 3 | 0 |
| **Total** | **34** | **34** | **0** |

## Decision-table routes

Each test answers the questions for one rule (with "My own rental contract" for housing) and checks that the route shows the expected steps, in the expected order, with the expected count.

| Test | Rule | Passport | Activity | Visa | Expected steps | Result |
|---|---|---|---|---|---|---|
| TC-R01 | R01 | EU/EEA/CH | Work for a company | n/a | 6, in the order in the decision table | ✅ Pass |
| TC-R02 | R02 | EU/EEA/CH | Freelance | n/a | 7, in the order in the decision table | ✅ Pass |
| TC-R03 | R03 | EU/EEA/CH | Remote for a company abroad | n/a | 6, in the order in the decision table | ✅ Pass |
| TC-R04 | R04 | EU/EEA/CH | Study | n/a | 6, in the order in the decision table | ✅ Pass |
| TC-R05 | R05 | EU/EEA/CH | Own means | n/a | 6, in the order in the decision table | ✅ Pass |
| TC-R06 | R06 | EU/EEA/CH | Just an NIE | n/a | 2, in the order in the decision table | ✅ Pass |
| TC-R07 | R07 | Non-EU | Work for a company | Yes | 6, in the order in the decision table | ✅ Pass |
| TC-R08 | R08 | Non-EU | Work for a company | No | 7, in the order in the decision table | ✅ Pass |
| TC-R09 | R09 | Non-EU | Freelance | Yes | 7, in the order in the decision table | ✅ Pass |
| TC-R10 | R10 | Non-EU | Freelance | No | 8, in the order in the decision table | ✅ Pass |
| TC-R11 | R11 | Non-EU | Remote for a company abroad | Yes | 6, in the order in the decision table | ✅ Pass |
| TC-R12 | R12 | Non-EU | Remote for a company abroad | No | 7, in the order in the decision table | ✅ Pass |
| TC-R13 | R13 | Non-EU | Study | Yes | 6, in the order in the decision table | ✅ Pass |
| TC-R14 | R14 | Non-EU | Study | No | 7, in the order in the decision table | ✅ Pass |
| TC-R15 | R15 | Non-EU | Own means | Yes | 6, in the order in the decision table | ✅ Pass |
| TC-R16 | R16 | Non-EU | Own means | No | 7, in the order in the decision table | ✅ Pass |
| TC-R17 | R17 | Non-EU | Just an NIE | n/a | 2, in the order in the decision table | ✅ Pass |

## Acceptance criteria

| Test | Criterion | What I did | Expected | Actual | Result |
|---|---|---|---|---|---|
| TC-A01 | **AC-01.1** Progress before the route | Choose a passport only | "1 of 4 questions answered", a progress bar, and the next question highlighted | "1 of 4 questions answered"; bar shown; "2. What will you do here?" highlighted | ✅ Pass |
| TC-A02 | **AC-01.2** Route appears without a submit button | Answer all four questions | Route appears straight away, titled "Your route: {n} steps"; no submit button | "Your route: 6 steps" appeared on the last answer; no submit button | ✅ Pass |
| TC-A03 | **AC-01.3** Each step's content | Open each step in all 17 routes | Name, place, description, what to bring, tip, official link and (where one exists) a guide link | All present in every step of every route | ✅ Pass |
| TC-A04 | **AC-02.1** Questions for non-EU | Non-EU, work for a company | Visa question is 3; housing is 4 | Exactly as expected | ✅ Pass |
| TC-A05 | **AC-02.2** Questions for EU | EU, work for a company | No visa question; housing is 3 | Exactly as expected | ✅ Pass |
| TC-A06 | **AC-02.3** Just need an NIE | Non-EU, just need an NIE | Visa and housing hidden; route after two answers | Two questions; "Your route: 2 steps" | ✅ Pass |
| TC-A07 | **AC-03.1** Own rental contract | Housing: own rental contract | Padrón asks for a contract of at least 3 months, or a rent receipt or utility bill | Shown as expected | ✅ Pass |
| TC-A08 | **AC-03.2** A room | Housing: a room | Padrón asks for signed authorisation and a copy of the owner's or tenant's ID, and says who can authorise | Shown as expected | ✅ Pass |
| TC-A09 | **AC-04.1** Ticking a step | Tick step 1 | "1 of 6 steps done"; "Next step" moves to step 2, which opens | Exactly as expected | ✅ Pass |
| TC-A10 | **AC-04.2** Progress is kept | Reload the page | Answers and ticks restored | Restored | ✅ Pass |
| TC-A11 | **AC-04.3** Clear ticks | Select "Clear ticks" | Ticks removed; answers kept | "0 of 6 steps done"; answers kept | ✅ Pass |
| TC-A12 | **AC-04.4** Start again | Select "Start again" | All answers cleared; focus on the first question | Cleared; focus on question 1 | ✅ Pass |
| TC-A13 | **AC-05.1** Copy checklist | Select "Copy checklist" | Numbered plain-text list with place, official link and [x] or [ ]; "Checklist copied" | As expected, with step 1 marked [x] | ✅ Pass |
| TC-A14 | **AC-05.2** Clipboard blocked | Copy with clipboard access blocked | "Copy not allowed here" | As expected | ✅ Pass |

## Extra checks

| Test | What I checked | Result |
|---|---|---|
| TC-X01 | The bank account step shows the **Optional** label in every route that includes it | ✅ Pass |
| TC-X02 | On a phone-sized screen, the hint says "Answer the questions above" and the route appears below the questions | ✅ Pass |
| TC-X03 | No step in any route is missing its place, what to bring, tip or official link | ✅ Pass |

## Issues found

**Scripted run: no planner defects.** The first run reported three failures, but all three were mistakes in my test script, not the planner: one test read the step counter instead of the question counter, and two clicked a section closed before reading it. I fixed the script and reran the whole set. Checking a failure before logging it as a defect is part of the process: a false defect wastes the developer's time.

**Review of the results: one minor defect.** Looking at the screenshot in Figure 1, I noticed the visa step showed a tip about freelancing on a route for someone working for a company. The tip was fixed text, so it appeared on every non-EU route without a visa, whatever the activity.

| | |
|---|---|
| **Defect** | [Issue #73](https://github.com/james-glass1999/arrivebcn/issues/73): freelance tip shown on every non-EU visa step |
| **Severity** | Minor: wrong advice text, but no wrong step or order |
| **Why the tests missed it** | AC-01.3 checked that each step *has* a tip, not that the tip fits the route |
| **Fix** | The freelance tip now shows only on freelance routes; other routes get a general tip. Fixed in English and Spanish and checked in a browser on both routes |
| **Lesson** | A test that checks content exists doesn't check it's right. Future test scripts will also check route-specific text |

## Sign-off

All 34 tests passed against the exit criteria. The planner is accepted as meeting the functional specification as of 22 December 2026.

**Signed off by:** James Glass, as product owner. On this project I'm both analyst and product owner. In a team, I'd prepare the evidence and the business owner would give the sign-off.

## Next

The test scripts can be rerun after every change to the planner, so a future change that breaks a route is caught before users see it. The next step is to run them automatically in GitHub Actions whenever the planner changes.
