# ArriveBCN: KPIs

**Project:** [ArriveBCN](https://arrivebcn.com) · **Artifact:** Key performance indicators · **Version:** 1.0, December 2026 · **Author:** James Glass

## Purpose

These KPIs define what success looks like for ArriveBCN and how it's measured. They follow from the research: newcomers struggle most with **not knowing the order**, **unclear or contradictory information** and **appointments** ([stakeholder map](stakeholder-map.md#survey-at-a-glance)). ArriveBCN can't create appointments, so its KPIs focus on what it can influence: whether people use the planner, whether the information stays accurate, and whether it helps.

## How the KPIs fit together

| Level | Question | KPIs |
|---|---|---|
| **Reach** | Are newcomers finding ArriveBCN? | K1, K2 |
| **Use** | Are they getting a route they can follow? | K3 |
| **Value** | Does it help? | K4, K5 |
| **Accuracy** | Can they trust it? | K6, K7, K8 |

Targets are only set where there's a baseline or where the target is under my control. Where there's no baseline yet, the first step is to measure for three months, then set a target. Inventing a number now would make the KPI meaningless.

## Reach

| ID | KPI | How it's measured | Source | Baseline | Target | Check |
|---|---|---|---|---|---|---|
| K1 | **Monthly visitors** | Unique visitors per month | GoatCounter | Set after 3 months | Set after 3 months | Monthly |
| K2 | **Visitors from partner channels** | Visits referred by employers, HR teams and expat groups | GoatCounter referrers | Set after 3 months | Growth month on month | Monthly |

**Why K2:** the [stakeholder map](stakeholder-map.md#feedback-on-linkedin) found that employers' HR teams are a channel to reach newcomers, and a recruiter offered to share the survey with colleagues.

## Use

| ID | KPI | How it's measured | Source | Baseline | Target | Check |
|---|---|---|---|---|---|---|
| K3 | **Planner completion rate** | Planner results shown ÷ visits to the planner page | GoatCounter event (backlog item [S1](moscow-backlog.md#should-have)) | Set after 3 months | Set after 3 months | Monthly |

**Why K3:** the planner is ArriveBCN's answer to "not knowing the order". If people start it but don't reach a result, the questions are too hard or too long.

## Value

| ID | KPI | How it's measured | Source | Baseline | Target | Check |
|---|---|---|---|---|---|---|
| K4 | **"Was this helpful?" yes rate** | Yes answers ÷ all answers, per guide | Feedback link (backlog item [M1](moscow-backlog.md#must-have)) | Set after 3 months | Set after 3 months | Monthly |
| K5 | **Share of newcomers who didn't know the order** | Re-run the same survey question, and compare | Survey, repeated after 12 months | 4 of 19 (December 2026) | Lower than the baseline | Yearly |

**Why K5:** it's the only outcome measure with a real baseline. It's a weak one: 19 responses is a small sample, and a change can't be credited to ArriveBCN alone. It's still worth tracking, with those caveats stated.

## Accuracy

| ID | KPI | How it's measured | Source | Target | Check |
|---|---|---|---|---|---|
| K6 | **Official changes reviewed within 7 days** | Share of "official change" issues closed within 7 days of opening | GitHub issues from the daily monitoring | 100% | Monthly |
| K7 | **Broken links fixed within 7 days** | Share of broken-link issues closed within 7 days | GitHub issues from the daily link check | 100% | Monthly |
| K8 | **Monitoring health** | Days the daily monitoring ran successfully ÷ days in the month | GitHub Actions run history | 95% or more | Monthly |

**Why these:** "contradictory information" was a problem for 6 of 19 respondents. ArriveBCN's promise is that every step is checked against the official source. These KPIs show whether that promise holds. They're fully under my control, so they get firm targets now.

## Not measured, on purpose

- **Time to get fully set up:** the survey asked this, and 9 of 19 took 3 months or more. It mostly depends on appointment availability, which ArriveBCN can't change, so it would measure the system rather than the site.
- **Referral income:** the backlog lists vetted professional referrals as a Could have ([C3](moscow-backlog.md#could-have)). Income isn't a KPI until that's in place, and it should never shape the guidance.
- **Individual visitor tracking:** GoatCounter counts visits without cookies or personal data. ArriveBCN doesn't need more than that to answer these questions.

## Review

I'll review the KPIs monthly from GoatCounter and GitHub, set targets for K1 to K4 after the first three months of data, and re-run the survey question for K5 in December 2027.

## Traceability

| KPI | Need or pain point | Source |
|---|---|---|
| K1, K2 | Reaching newcomers through employers and groups | [Stakeholder map](stakeholder-map.md#how-arrivebcn-engages-with-each-group) |
| K3 | Not knowing the order | [Survey](stakeholder-map.md#survey-at-a-glance), [journey map](journey-map.md#1-before-moving) |
| K4 | No direct user feedback | [Backlog M1](moscow-backlog.md#must-have) |
| K5 | Not knowing the order | [Survey](stakeholder-map.md#survey-at-a-glance) |
| K6–K8 | Contradictory, stale information | [Survey](stakeholder-map.md#survey-at-a-glance), [personas](personas.md#needs-that-every-persona-shares) |
