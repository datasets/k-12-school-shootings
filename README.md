Recorded gun incidents at US schools rose from 41 in 2015 to 353 in 2023. Annual counts of firearm incidents on US K-12 school property recorded by the [K-12 School Shooting Database](https://k12ssdb.org/all-shootings), from 1966 through partial 2026. This is a frozen snapshot retrieved on 10 December 2026, not a live feed.

## What stands out

The database recorded about 350 incidents in 2023, its highest annual total in this snapshot. It recorded about 240 in 2025. The 2026 count is partial and should not be compared directly with complete calendar years. Exact source counts are retained in the CSV.

## What the counts mean

An incident includes a gun fired, a gun brandished with intent to harm, or a bullet hitting school property, regardless of casualties, time or day. The definition includes accidents, suicides, disputes, gang shootings and afterhours events. These counts are not counts of active shooters, mass shootings, victims or incidents during teaching hours. The source's broad definition also includes incidents with no shot fired.

The published annual chart supplies 61 calendar-year observations. `coverage=full_year` identifies elapsed calendar years; it does not assert complete ascertainment. `coverage=partial` identifies 2026. The source gives no precise data cutoff for the partial year, so retrieval date must not be interpreted as the date of the latest incident. Historic counts can change as the publisher revises records. Open-source reporting may miss incidents, especially in older years; changes in recorded counts alone do not measure changes in underlying risk.

## Data

`data/annual-incidents.csv` has one row per year: `year` (integer primary key), `incidents` (nonnegative integer), and `coverage` (`full_year` or `partial`). No victim or shooter details are included.

## Source and licence

Required citation: **Riedman, David (2025). K-12 School Shooting Database.** Source: [All Shootings](https://k12ssdb.org/all-shootings); [research methodology](https://k12ssdb.org/methodology-1). Its footer states “Copyright © 2026 K-12 School Shooting Database - All Rights Reserved.” No open licence is stated or inferred. This package records those actual terms; it does not grant an open licence to the source material. The annual counts come from the Google chart publicly embedded by the publisher, not the event-level Excel file available on request.

## Reproduce and upkeep

Run `node scripts/build.mjs`, then `node scripts/validate-datapackage.mjs .`. The build verifies SHA-256 hashes, decodes the archived chart's JSON without executing its JavaScript, and validates all 61 unique consecutive years before writing the CSV. It uses no network access or dependencies. `archive/PROVENANCE.md` records source URLs and terms.

There is no refresh schedule. Run DataPressr’s `data-gate.mjs .` against the previous committed snapshot before committing any refresh. A future update requires an accessible primary published chart or download, review of source terms, a new archived snapshot and independent review of the extraction, changed counts and partial-year label before publication.
