# Restaurant Search: Turning User Questions into SQL and Requirements

**Scenario:** a food delivery app is adding search filters to its New York restaurant listings. The product team wants to know which questions users ask, whether the data can answer them, and what rules the filters need.

**Data:** a table called `nomnom` with each restaurant's name, neighbourhood, cuisine, review score, price ($ to $$$$) and health grade. (Practice dataset.)

**My role:** turn user questions into queries, check the data supports each one, and capture the business rules and data issues the filters will need.

---

## The business questions

| # | User question | SQL technique |
|---|---|---|
| Q1 | What areas and cuisines can I filter by? | `DISTINCT` |
| Q2 | Show me Chinese restaurants | `WHERE` (category) |
| Q3 | Only show well-reviewed places | `WHERE` (number) |
| Q4 | I want an upmarket Italian dinner | `AND`, `LIKE` |
| Q5 | I only remember part of the name | `LIKE` with wildcards |
| Q6 | Who delivers to my area? | `OR` / `IN` |
| Q7 | Which places have no health grade yet? | `IS NULL` |
| Q8 | What are the top 10? | `ORDER BY`, `LIMIT` |
| Q9 | Describe ratings in words, not numbers | `CASE` |

---

## Q1. What can users filter by?

Before designing filters, check which values actually exist.

```sql
SELECT DISTINCT neighborhood FROM nomnom;
SELECT DISTINCT cuisine FROM nomnom;
```

**What it tells the team:** 6 neighbourhoods (Brooklyn, Midtown, Chinatown, Uptown, Queens, Downtown) and 13 cuisines. That's a manageable list, so both work as **fixed dropdowns** built from the data, not free-text fields.

## Q2. Filter by cuisine

```sql
SELECT *
FROM nomnom
WHERE cuisine = 'Chinese';
```

**What it tells the team:** a single exact-match filter is enough for cuisine, because the values are clean and consistent.

## Q3. Filter by rating

```sql
SELECT *
FROM nomnom
WHERE review >= 4;
```

**What it tells the team:** "4 and above" is a simple threshold. The open question for the product owner is **which thresholds to offer** (for example 3+, 4+, 4.5+).

## Q4. Upmarket Italian

```sql
-- Exactly $$$
SELECT *
FROM nomnom
WHERE cuisine = 'Italian'
  AND price = '$$$';

-- $$$ or more
SELECT *
FROM nomnom
WHERE cuisine = 'Italian'
  AND price LIKE '%$$$%';
```

**What it tells the team:** price is stored as text ($, $$, $$$, $$$$), so "$$$ or more" needs pattern matching. That's a sign the data should store price as a **number (1–4)** if users will filter by ranges.

## Q5. Partial name search

```sql
SELECT *
FROM nomnom
WHERE name LIKE '%meatball%';
```

**What it tells the team:** name search should match **anywhere in the name**, not just the start.

## Q6. Delivery areas

```sql
SELECT *
FROM nomnom
WHERE neighborhood IN ('Midtown', 'Downtown', 'Chinatown');
```

**What it tells the team:** a multi-select area filter works directly on the data.

## Q7. Missing health grades

```sql
SELECT *
FROM nomnom
WHERE health IS NULL;
```

**What it tells the team:** some restaurants have **no health grade yet**. The filter design must decide what to show for them: hide them, or show "Grade pending".

## Q8. Top 10 by rating

```sql
SELECT *
FROM nomnom
ORDER BY review DESC
LIMIT 10;
```

**What it tells the team:** a "Top rated" list is easy, but needs a **tie-break rule** when several restaurants share a score.

## Q9. Ratings in plain words

```sql
SELECT name,
CASE
  WHEN review > 4.5 THEN 'Extraordinary'
  WHEN review > 4   THEN 'Excellent'
  WHEN review > 3   THEN 'Good'
  WHEN review > 2   THEN 'Fair'
  ELSE 'Poor'
END AS rating_label
FROM nomnom;
```

**What it tells the team:** labels make ratings easier to scan, but the **band boundaries are a business decision**, not a technical one, so they belong in the requirements.

---

## From analysis to requirements

| Finding | Becomes |
|---|---|
| Neighbourhoods and cuisines are short, clean lists | **Requirement:** area and cuisine filters are dropdowns populated from the data |
| Price is stored as text | **Data change request:** store price as 1–4 so range filters are reliable |
| Some health grades are missing | **Acceptance criterion:** *Given a restaurant has no health grade, when it appears in results, then it shows "Grade pending"* |
| Top-rated lists can tie | **Business rule:** define how ties are ordered, for example by health grade, then name (to confirm with the product owner) |
| Rating labels depend on band boundaries | **Business rule:** document the bands (above 4.5 = Extraordinary, and so on) and get them signed off |

**Skills shown:** `SELECT`, `WHERE`, `DISTINCT`, `AND`/`OR`/`IN`, `LIKE`, `IS NULL`, `ORDER BY`, `LIMIT`, `CASE`, plus turning query results into requirements, business rules and acceptance criteria.
