# ArriveBCN: Process Model (BPMN)

**Project:** [ArriveBCN](https://arrivebcn.com) · **Artifact:** BPMN 2.0 process model · **Version:** 1.0, December 2026 · **Author:** James Glass

## Purpose

This model shows how a non-EU newcomer gets a TIE (foreigner identity card) in Barcelona **as it works today**: who does each step, where the decisions are, and where people wait. The TIE was the hardest procedure for 7 of 19 survey respondents, the most of any step, so it's the process worth modelling first.

It's drawn in **BPMN 2.0**, the standard notation for business processes, and the source file opens in any BPMN tool.

[:material-download: Download the BPMN file](../../assets/bpmn/tie-process.bpmn){ .md-button download } [:material-open-in-new: Open the diagram full size](../../assets/bpmn/tie-process.svg){ .md-button target="_blank" }

<figure markdown>
![BPMN 2.0 diagram of getting a TIE in Barcelona, with lanes for the newcomer, the bank and Policía Nacional](../../assets/bpmn/tie-process.svg){ .bpmn-diagram }
</figure>

<p class="fig-caption" markdown>**Figure 1. Getting a TIE in Barcelona (as-is).** You can open the downloaded file in [bpmn.io](https://demo.bpmn.io) or Camunda Modeler to view and edit it.</p>

## How to read it

| Symbol | Meaning | In this model |
|---|---|---|
| **Pool and lanes** | The whole process, split by who does the work | Newcomer, Bank, Policía Nacional |
| **Rounded box** (task) | A piece of work | "Fill in fee form 790, code 012" |
| **Diamond with an X** (exclusive gateway) | A decision: only one path is taken | "Automatic appointment received?", "Free slot?" |
| **Thin circle / thick circle** | Start and end of the process | "Permit granted, or arrived in Spain" → "TIE in hand" |
| **Circle with a clock** (timer event) | A wait | "Try again later", "About 40 days" |
| **Bracket with dotted line** (annotation) | A note on a step | The deadline, the pilot, the survey finding |

## What the model shows

1. **The appointment loop is the bottleneck.** If no automatic appointment arrives within 20 days, the newcomer searches the cita previa site, and if there's no free slot they wait and try again. The loop has no end point, which is why 12 of 19 survey respondents struggled with appointments.
2. **The process crosses three parties.** The newcomer moves between the cita previa website, a bank (to pay the fee before the appointment) and the police, and nobody owns the whole journey.
3. **There's a deadline running throughout.** The application is due within a month of arriving, or of the permit being granted, while the appointment loop can take longer than that.
4. **A change is under way.** Since October 2026, a pilot sends automatic appointments to about 1 in 10 approved files. In the model, this is the "Yes" path that skips the loop entirely.

## How ArriveBCN uses it

- The **planner** gives each newcomer these steps in order, with the documents for each one.
- The **appointments guide** explains how and where to book, and that appointments are always free.
- The **TIE guide** tells people to pay the fee before the appointment and to watch for the automatic appointment.

## Source and limits

The steps come from the ArriveBCN [TIE guide](https://arrivebcn.com/guides/tie/), which is checked against official sources and monitored daily. The pain point figures come from the [survey](stakeholder-map.md#survey-at-a-glance). The model covers the main route (form EX-17 or MI-TIE, then fingerprints). It leaves out renewals, lost cards and appeals.

Related: the [as-is journey map](journey-map.md) shows the same process from the newcomer's point of view, including how it feels.
