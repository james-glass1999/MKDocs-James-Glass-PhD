# Market Sizing with US Census Data: Where Are Our Customers?

**Scenario:** a company planning a US launch for a premium subscription product wants to shortlist states for a pilot. Its target customer has **above-average income** and is **relatively young**. The team asks: which states fit that profile best?

**Data:** the American Community Survey (ACS) 1-year estimates for 2015, a public US Census dataset, loaded into SQLite. The `states` table holds each state's per-capita income and median age.

**My role:** answer the question with the data, show the evidence, recommend a shortlist, and flag what the analysis can't yet tell the team.

---

## The business questions

| # | Stakeholder question | SQL technique |
|---|---|---|
| Q1 | Which states have the highest income? | `ORDER BY` |
| Q2 | Which states have the youngest population? | `ORDER BY` |
| Q3 | Which states score well on both? | `ORDER BY`, `LIMIT`, `INTERSECT` |

---

## Q1. Income by state

```sql
SELECT name, per_capita_income
FROM states
ORDER BY per_capita_income ASC;
```

**Result (excerpt, lowest to highest):**

| State | Per-capita income ($) |
|---|---|
| Puerto Rico | 18,626 |
| Mississippi | 40,593 |
| Arkansas | 41,995 |
| West Virginia | 42,019 |
| … | … |
| California | 64,500 |
| Massachusetts | 70,628 |
| New Jersey | 72,222 |
| Hawaii | 73,486 |
| District of Columbia | 75,628 |
| Maryland | 75,847 |

**Finding:** income varies widely. Southern states cluster at the bottom; coastal and urban areas sit at the top. Maryland, DC, Hawaii, New Jersey and Massachusetts lead.

## Q2. Median age by state

```sql
SELECT name, median_age
FROM states
ORDER BY median_age ASC;
```

**Result (excerpt, youngest to oldest):**

| State | Median age |
|---|---|
| Utah | 30.6 |
| Alaska | 33.3 |
| District of Columbia | 33.8 |
| Texas | 34.4 |
| … | … |
| Florida | 41.8 |
| West Virginia | 42.2 |
| New Hampshire | 42.8 |
| Vermont | 43.1 |
| Maine | 44.6 |

**Finding:** Utah is the youngest by a clear margin. The Northeast skews oldest, and Florida's older profile reflects retirement migration.

## Q3. Which states fit both?

Comparing the two lists, **District of Columbia** is the only state near the top of both: the third-youngest and the second-highest income. To check this properly rather than by eye, the next query returns the states in the top ten for both measures at once:

```sql
SELECT name FROM (
  SELECT name FROM states ORDER BY per_capita_income DESC LIMIT 10
)
INTERSECT
SELECT name FROM (
  SELECT name FROM states ORDER BY median_age ASC LIMIT 10
);
```

---

## Recommendation

1. **Pilot in the District of Columbia.** It is the clearest match for a high-income, younger customer.
2. **Shortlist by trade-off for a second market:** Maryland, New Jersey or Massachusetts if income matters most; Utah or Texas if age matters most.
3. **Agree the weighting with the stakeholders** (how much income matters compared with age) before ranking further, because that business decision changes the answer.

## What this analysis can't tell the team yet

| Gap | Why it matters |
|---|---|
| The data is from 2015 | Income and age have shifted since; re-run on the latest ACS release |
| State averages hide city-level differences | A young, high-income city can sit inside an older, lower-income state; the `places` table would show this |
| Per-capita income isn't spending power | Cost of living, especially in DC and Hawaii, may cancel out higher income |
| Market size isn't included | DC is small; a pilot there is easy to run but its population limits revenue |

---

??? note "Working notes: setting up SQLite and debugging (click to expand)"
    How I installed SQLite on macOS, opened the database and fixed the errors I hit along the way.

    #### Step 1: Locate SQLite Tools

    After downloading the SQLite tools, I navigated through the filesystem:

    ```bash
    ls
    cd Desktop
    ls
    cd sqlite-tools-osx-x64-3510100
    ```

    This confirmed the location of the SQLite binaries.

    ---

    #### Step 2: Move sqlite3 into the System PATH

    **Initial attempt:**

    ```bash
    mv sqlite3 /usr/local/bin/
    ```

    **Result:**

    ```text
    Permission denied
    ```

    **Corrected attempt using administrator privileges:**

    ```bash
    sudo mv sqlite3 /usr/local/bin/sqlite3
    ```

    This succeeded because `/usr/local/bin` is a protected directory.

    ---

    #### Step 3: Verify SQLite Installation

    ```bash
    sqlite3 --version
    ```

    **Output:**

    ```text
    SQLite 3.43.2 2023-10-10 (64-bit)
    ```

    This confirmed:

    - SQLite was installed correctly
    - The binary was accessible globally
    - The interactive SQLite shell could launch

    ---

    #### Step 4: Learn the difference between Terminal vs SQLite Shell

    I learned the important distinction between:

    - Terminal shell (zsh)
    - SQLite shell (sqlite>)

    Attempting shell commands inside SQLite:

    ```sql
    sqlite> pwd
    sqlite> ls
    ```

    **Result:**

    - SQLite entered continuation mode (...>)

    Exit safely with:

    ```sql
    Ctrl + C
    ```

    **Key learning:**

    - Shell commands do not work inside SQLite. 
    - SQLite expects valid SQL.
    - Ctrl + C safely cancels unfinished SQL

    ---

    #### Step 5: Opening the Database (First Mistake)

    **Attempt:**

    ```bash
    sqlite3 acs-1-year-2015.sqlite
    ```

    Inside SQLite:

    ```sql
    .schema
    ```

    **Result:**

    - No output

    **What happened:**

    SQLite silently created a new empty database because the file did not exist in the current directory.

    ---

    #### Step 6: Locating the Correct Database File

    To find the actual database:

    ```bash
    find ~ -name "acs-1-year-2015.sqlite" 2>/dev/null
    ```

    **Result:**

    ```text
    /Users/username/Desktop/acs-1-year-2015.sqlite
    /Users/username/acs-1-year-2015.sqlite
    ```

    **Key insight:**

    SQLite creates a new database file if the specified file does not exist.

    ---

    #### Step 7: Opening the Correct Database

    ```bash
    sqlite3 /Users/username/Desktop/acs-1-year-2015.sqlite
    ```

    #### Step 8: Inspecting Database Contents

    ```sql
    .databases
    ```

    **Output:**

    ```text
    main: /Users/username/Desktop/acs-1-year-2015.sqlite r/w
    ```

    ```sql
    .tables
    ```

    **Output:**

    ```text
    congressional_districts
    places
    states
    ```

    Then:

    ```sql
    .schema
    ```

    **Result:**

    - Full schemas for all tables
    - Indexes on key columns for performance

    ---

    #### Step 9: First SQL Errors (Debugging Phase)
    #### Error 1: Column Name Typo

    - per_captia_income   ❌
    - per_capita_income   ✅

    SQLite returned:
    Parse error: no such column


    ```sql
    SELECT per_captia_income FROM states;
    ```

    Error:

    ```text
    Parse error: no such column
    ```

    ---

    Correct column name:

    ```text
    per_capita_income
    ```

    ---

    #### Error 2: Multiple SELECT Statements

    Typing multiple SELECT clauses caused:

    ```text
    Parse error: near "SELECT": syntax error
    ```

    **Fix:**

    - Press Ctrl + C
    - Re-enter a single valid SQL statement

    ---

**Skills shown:** `SELECT`, `ORDER BY`, `LIMIT`, subqueries, `INTERSECT`, plus turning query results into a recommendation, stating trade-offs and naming the limits of the data.
