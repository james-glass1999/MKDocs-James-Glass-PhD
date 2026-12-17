# Startup Market Landscape: Answering an Investment Team's Questions with SQL

**Scenario:** an investment team is reviewing a portfolio of well-known startups. Before their planning meeting they want a quick, evidence-based view of the market: how big it is, where the money is, and which categories are crowded.

**Data:** a SQLite table called `startups` with each company's name, category, location, funding stage, valuation, amount raised, founding year and employee count. (Practice dataset.)

**My role:** turn the team's questions into queries, summarise what each one tells them, and flag the data issues to resolve before anyone relies on the numbers.

---

## The business questions

| # | Stakeholder question | SQL technique |
|---|---|---|
| Q1 | How many companies are we looking at, and what's their total value? | `COUNT`, `SUM` |
| Q2 | What's the biggest funding round, overall and at Seed? | `MAX`, `WHERE` |
| Q3 | How mature is the portfolio? | `MIN` |
| Q4 | Which categories are valued highest? | `AVG`, `GROUP BY`, `ORDER BY` |
| Q5 | Which categories are most crowded? | `COUNT`, `GROUP BY`, `HAVING` |
| Q6 | Where are the large companies based? | `AVG`, `GROUP BY`, `HAVING` |

---

## Q1. Size of the portfolio

```sql
SELECT COUNT(*) FROM startups;
SELECT SUM(valuation) FROM startups;
SELECT ROUND(AVG(valuation), 2) FROM startups;
```

**What it tells the team:** the headline numbers for the meeting: how many companies, their combined value, and an average to compare each category against.

## Q2. Biggest funding rounds

```sql
SELECT MAX(raised) FROM startups;

SELECT MAX(raised)
FROM startups
WHERE stage = 'Seed';
```

**What it tells the team:** the largest round overall, and the largest at Seed stage, which shows how much early-stage companies in this market can raise.

## Q3. How mature is the portfolio?

```sql
SELECT MIN(founded) FROM startups;
```

**What it tells the team:** the oldest company's founding year, a quick check on whether "startup" still describes the whole list.

## Q4. Where is the value?

```sql
SELECT category, ROUND(AVG(valuation), 2) AS avg_valuation
FROM startups
GROUP BY category
ORDER BY avg_valuation DESC;
```

**What it tells the team:** categories ranked by average valuation, showing where the market is putting the most value.

## Q5. Which markets are crowded?

```sql
SELECT category, COUNT(*) AS companies
FROM startups
GROUP BY category
HAVING COUNT(*) > 3
ORDER BY companies DESC;
```

**What it tells the team:** categories with more than three companies. Combined with Q4, this separates **high-value, crowded markets** from **high-value, open ones**, which is the comparison the team actually needs.

## Q6. Where are the large companies?

```sql
SELECT location, ROUND(AVG(employees)) AS avg_employees
FROM startups
GROUP BY location
HAVING AVG(employees) > 500;
```

**What it tells the team:** locations where the average company has more than 500 staff, a sign of mature hubs with a deeper talent pool.

---

## Recommendation to the team

Bring Q4 and Q5 to the meeting as **one view**: each category's average valuation next to its number of companies. That answers the real question, "where is the value, and how much competition is there?", in one table instead of two.

```sql
SELECT category,
       COUNT(*)                 AS companies,
       ROUND(AVG(valuation), 2) AS avg_valuation
FROM startups
GROUP BY category
ORDER BY avg_valuation DESC;
```

## Data questions to resolve first

| Issue | Why it matters |
|---|---|
| Are valuations in the same currency, and from the same date? | Otherwise totals and averages compare unlike things |
| Do some companies have no valuation or funding recorded? | `AVG` ignores missing values, which can skew a category |
| Is `category` consistent (for example "Fintech" vs "FinTech")? | Inconsistent labels split one market into two |
| Are averages distorted by one very large company? | A median or a "without outliers" view may be fairer |

**Skills shown:** `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, `ROUND`, `GROUP BY`, `HAVING`, `ORDER BY`, plus framing analysis around stakeholder questions and checking data quality before drawing conclusions.
