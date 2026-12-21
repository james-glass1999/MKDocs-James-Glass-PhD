# Barcelona Tourist Flats (Power BI)

A Power BI dashboard built from two real open datasets published by Barcelona City Council. It answers one question: **where are Barcelona's licensed tourist flats concentrated, once you account for how many people live there?**

![Power BI dashboard: tourist flats per 1,000 residents by neighbourhood, flats by district, and a neighbourhood table](../assets/dashboards/barcelona-tourist-flats.png)
<p class="fig-caption">Figure 1. The finished dashboard in Power BI Desktop.</p>

## The question

Raw counts of tourist flats mostly tell you which areas are big. For a team looking at housing pressure, a fairer measure is **tourist flats per 1,000 residents**. I framed the work for that kind of stakeholder, a city housing team, as a self-directed exercise:

- Which neighbourhoods carry the highest density of licensed tourist flats?
- Does the per-resident view change the picture compared with raw counts?
- Which neighbourhoods have none at all?

## The data

| Dataset | Source | What I used |
|---|---|---|
| Tourist housing register (HUTs) | Open Data BCN, `hut_comunicacio_opendata.csv` (downloaded Dec 2026) | One row per licensed flat: licence ID, district, neighbourhood, places, coordinates |
| Population | Open Data BCN, `2026_pad_mdbas.csv` (Municipal Register, 1 Jan 2026) | Residents by census section, summed to neighbourhood |

Both are published under Creative Commons Attribution 4.0.

## How I built it

1. **Cleaned the data in Power Query.** I kept the six columns I needed from the register and removed the 7 records with no neighbourhood code. I noted other data-quality issues rather than hiding them: 100 records have no number of places, 96 Generalitat registration numbers appear more than once, and district names in the register are inconsistent (upper case, missing accents).
2. **Reshaped the population data.** The population file has one row per census section (1,068 rows). I grouped it to one row per neighbourhood (73 rows) with total residents.
3. **Modelled the relationship.** I linked the two tables on the neighbourhood code as a one-to-many relationship, and used the population table's names in visuals because they're clean.
4. **Wrote three DAX measures.**
   ```
   Flats = COUNTROWS('Tourist Flats') + 0
   Total Residents = SUM(Population[Residents])
   Flats per 1,000 Residents = DIVIDE([Flats], [Total Residents]) * 1000
   ```
   The `+ 0` makes neighbourhoods with no flats show 0 instead of disappearing.
5. **Checked the totals.** The dashboard's totals (10,698 flats, 1,729,963 residents, 6.18 per 1,000) match an independent calculation in Python.

## What it shows

- **The city average is 6.2 licensed tourist flats per 1,000 residents.**
- **Dreta de l'Eixample stands apart, at 39.4 per 1,000**, more than six times the city average. Sant Antoni (17.2) and Antiga Esquerra de l'Eixample (16.9) come next.
- **The per-resident view changes the ranking.** Smaller neighbourhoods such as la Font de la Guatlla (12.8) and la Vila Olímpica (11.1) make the top 10, even though their raw counts are low.
- **The top 10 neighbourhoods hold 59% of licensed flats but only 20% of residents.**
- **At district level, Eixample has 17.7 per 1,000; Nou Barris has 0.2.** Eight neighbourhoods, including la Clota, Torre Baró and Ciutat Meridiana, have none at all.

## Limits

- The register covers **licensed** flats only. Unlicensed listings aren't included.
- Residents are a proxy for housing stock. A per-home measure would need cadastre data, which is a possible next step.
- This is one snapshot. Adding older quarterly files from the same portal would show how the picture has changed over time.

## Tools

Power BI Desktop (Power Query, data modelling, DAX), Python (pandas) for the cross-check.
