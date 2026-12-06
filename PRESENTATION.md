# Waypoint presentation guide

## Introduction

Travelers and group organizers may know the airfare but still lack a single view of lodging, activities, airport driving, and their shared budget. **Waypoint** puts those trip assumptions together in a responsive planning page and makes uncertainty visible instead of presenting incomplete estimates as a confirmed total.

The intended users are travelers, trip organizers, and business travelers. Waypoint supports planning only: it does not book travel, process payments, or provide guaranteed live prices.

## Live demonstration

Use the supported sample itinerary **Salt Lake City, Utah → San Francisco, California**, from **May 14, 2027** through **May 18, 2027**, for **2 travelers**. Explain that all price values in the demonstration are illustrative or user-entered assumptions.

1. Submit the sample trip and point out the selected departure and arrival airports, the alternate Oakland airport, and the displayed sample round-trip fares.
2. Change departure-airport flexibility to **50 miles** to include the Provo Airport option in the configured example. Select another airport and show the flight and route estimates update.
3. Enter a hotel rate of **$125 USD per room per night**, **2 rooms**, and an activity cost of **$35 USD per traveler**. Keep the date-based hotel-night mode, which derives **4 nights** from the dates.
4. Set vehicle economy to **20 miles per gallon** and gas to **$5 USD per gallon**.
5. Set the total group budget to **$1,736 USD** and submit. Show the complete estimate, expense bars, average per traveler, and exact-budget indicator.
6. Change the budget to **$2,000 USD** to show the under-budget comparison. Then clear an optional activity cost to show that an incomplete estimate displays an available subtotal and does not claim a definitive budget remainder.
7. Change the destination to a supported city, such as **London, United Kingdom**, and show its destination heading, hotel examples, and interest-filtered activity list. Change to an unsupported destination to show the honest unavailable-data message and destination-specific search links.

## Independently calculated sample results

These values are calculated independently from the app's displayed sample fare and the entered assumptions:

| Component | Arithmetic | Expected result |
|---|---:|---:|
| Flight for the group | **$328 USD** round-trip fare per traveler × **2 travelers** | **$656 USD** |
| Hotel | **$125 USD** per room per night × **2 rooms** × **4 nights** | **$1,000 USD** |
| Activities | **$35 USD** per traveler × **2 travelers** | **$70 USD** |
| Shared fuel | (**7 + 13 + 13 + 7 miles**) ÷ **20 miles per gallon** × **$5 USD per gallon** | **$10 USD** |
| Estimated group total | **$656 USD + $1,000 USD + $70 USD + $10 USD** | **$1,736 USD** |
| Average per traveler | **$1,736 USD** ÷ **2 travelers** | **$868 USD per traveler** |
| Budget result | **$1,736 USD** estimate compared with **$1,736 USD** budget | Exact budget; **100.0%** used |

The **40-mile** total above uses the configured sample distances for the four legs: **7 miles** from home to SLC, **13 miles** from SFO to the destination, and the corresponding return legs. Fuel is counted once for the group, not once per traveler.

## Highlights

- A completeness-aware trip estimate that distinguishes zero from unavailable costs.
- Shared fuel calculation and hotel-night modes that can be independently checked.
- Under-budget, exact-budget, over-budget, and incomplete-estimate budget states.
- Airport flexibility and selectable airport options that refresh associated sample comparisons.
- Destination-specific activities for **25 supported destinations**, interest filtering, and clear handling of destinations without catalog data.
- Responsive layouts and an accessible dependency-free validation runner.

## Validation and fixes

The current browser validation runner executes **90 individually identified cases** against the real page, covering required/invalid input, daylight-saving boundaries, calculations, hotel nights, budgets, airports, destination recommendations, hotel attribution, mobile widths, and runtime errors. The final run passed all **90 cases** with **0 failures** and **0 captured JavaScript runtime errors**. Eight additional malformed-number inputs were exercised by typing into actual browser number fields; the browser set `validity.badInput` and the app showed the expected field-specific errors.

Earlier project work corrected several real issues documented in the commits and prompt logs:

- The budget display was wired to the correct element and treated an empty budget differently from an entered **$0 USD** budget.
- Trip validation was expanded and date durations were calculated using UTC day values to avoid daylight-saving-time shifts.
- Activity suggestions stopped reusing San Francisco content for unrelated destinations, and editing a selected hotel sample now changes its price attribution to a user-entered assumption.

During the current validation-suite work, initial failures were test-fixture oracles—not application failures. Airport expected values were corrected to match the configured route samples, airport selection is explicitly reset between test cases, and mobile overflow assertions now compare document width with the client viewport. Destination expectations were adjusted to respect the default interest filter. The full suite then passed.

The activity links were not individually checked for live availability. The test suite does not validate live provider pricing or establish that a sample fare is cheapest in the market.

## Team contributions

The contribution report is grounded in Git authorship and individual prompt logs:

- **Max Whitmore** created the early mockup and visual design and contributed city suggestions and early airport/flight interactions. See commits `a9192ee` and `4342d1f` and [Max's prompt log](prompt-logs/maxwhit.md).
- **Ethan Thompson** authored substantial project/specification work and later delivered the airport directory and labeled estimate behavior, followed by stages three through five. See commits `68122aa`, `4908f28`, `39e6853`, and `31d4e40` and [Ethan's prompt log](prompt-logs/bobostrig.md).
- **Sawyer Schenewark** delivered the input validation, interactive trip calculator and budget visualization, then the destination-specific activity catalog and hotel-price attribution fix. See commits `ebeebe1`, `5e7773b`, and `ec3b616` and [Sawyer's prompt log](prompt-logs/Texastornado3.md).

## Likely questions

**Are the flight and hotel prices live?**  
No. Flight fares and fictional hotel rates are visibly labeled sample values; hotel, activity, and fuel entries are user assumptions. The static page does not connect to an authorized live travel-pricing provider.

**Does “lowest displayed” mean cheapest available in the market?**  
No. It means the lowest among the sample fares currently displayed. It is not a market-wide search or booking quote.

**Why is fuel not multiplied by the number of travelers?**  
The trip's driving fuel is a shared vehicle cost, so the app adds it once to the group total.

**How does the app handle missing optional costs?**  
It displays the available subtotal and identifies missing components. It does not claim a complete total or definitive remaining/over-budget amount until all expected components are known.

**How are trip nights calculated?**  
The app subtracts UTC-midnight date values, avoiding daylight-saving-time changes in the local time zone. Manual hotel nights are a separate positive whole-number assumption and persist when travel dates change.

**Where do airports and activity suggestions come from?**  
The directory loads the public OurAirports CSV and supplements it with curated city-to-airport entries. Activities are a static destination catalog with attraction/official-site links; no admissions or operating hours are claimed.

**Is Waypoint deployed?**  
The expected GitHub Pages URL returned HTTP 404 when checked on **December 6, 2026**. The team must enable Pages and verify the resulting deployment before presenting a live URL.

## Final submission checklist

- [ ] Run the local **90-case** browser validation suite and review its case-by-case output.
- [ ] Demonstrate the sample arithmetic and explain that prices/routes are estimates.
- [ ] Enable GitHub Pages and confirm the published app and validation runner load.
- [ ] Verify the final deployed URL, external links, screenshots, and mobile layout.
- [ ] Keep all required individual prompt logs and the project specification in the submitted repository.
- [ ] Make no claims of live pricing, guaranteed availability, or market-wide cheapest fares.
