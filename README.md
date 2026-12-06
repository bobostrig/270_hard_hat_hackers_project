# Waypoint

Waypoint is a responsive, front-end trip planner for travelers and trip organizers. It combines airport choices, clearly labeled illustrative flight and driving estimates, destination ideas, and an editable group-cost calculator in one place.

## The problem it addresses

Travelers often compare airfare separately from lodging, activities, and the cost of getting to and from airports. Waypoint brings those assumptions together so a group can see what is known, what remains incomplete, and how an estimated trip compares with a group budget before making plans.

Waypoint is a planning aid, not a booking service or a source of confirmed prices.

## Features

- Required departure and destination cities, travel dates, and traveler count. An empty traveler field defaults to **1 traveler**.
- Searchable airport suggestions and a global airport directory using OurAirports data plus a curated city-to-airport list.
- Departure-airport flexibility in miles and selectable airport options.
- Round-trip sample fares for configured airport pairs and a clearly labeled **$450 USD** fallback estimate when no pair-specific sample exists.
- Four sample or best-guess driving legs, adjustable fuel economy in miles per gallon, and gas price in US dollars per gallon.
- Optional hotel costs, with fictional **$120 USD** and **$180 USD** nightly sample rates for supported cities, room count, date-based nights, and manual-night mode.
- A static activity catalog for **25 destinations**, filtered by selected interests and linked to attraction or official sites where provided.
- Optional activity costs entered in US dollars per traveler.
- Flight, hotel, activity, and shared-fuel totals; per-traveler averages; expense bars; and a budget progress indicator.
- Clear handling of invalid input, explicit zero costs, incomplete estimates, and unsupported destinations.

All travel prices and route values are sample estimates or user-entered assumptions. Waypoint does not retrieve live airfare, hotel pricing, gas prices, driving routes, attraction admission prices, operating hours, or availability.

## Use Waypoint

1. Enter a departure city, destination, departure date, return date, and traveler count.
2. Optionally enter a whole-group budget, departure-airport flexibility in miles, hotel rate in US dollars per room per night, room count, activity cost in US dollars per traveler, fuel economy in miles per gallon, and gas price in US dollars per gallon.
3. Keep hotel nights automatic to use the date range, or select manual nights and enter a positive whole number.
4. Choose airport options and activity interests. For supported destinations, review the destination-specific activity ideas and fictional sample hotel listings.
5. Select **Search sample trip** to validate and apply the trip details.
6. Review the displayed flight samples, route estimates, expense breakdown, estimate completeness, and budget comparison. A blank optional cost remains unavailable; an entered zero is counted as a known zero cost.

## Run locally

The app is plain HTML, CSS, and JavaScript; no package installation or build step is required.

From the repository root, start a local static server:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) in a browser. Stop the server with **Ctrl+C**. Opening `index.html` directly also works for the core app, but the airport-directory request requires network access.

## Screenshots

The screenshots show the working app using the same sample trip used in the presentation: two travelers, four nights, and a complete estimated group cost of **$1,736 USD** at an exact **$1,736 USD** budget. They are actual browser captures, not mockups.

![Waypoint desktop trip estimate](screenshots/waypoint-desktop.png)

![Waypoint mobile trip estimate](screenshots/waypoint-mobile.png)

## Cost calculations

For the documented sample trip:

| Component | Calculation | Result |
|---|---:|---:|
| Flight | **$328 USD** per traveler × **2 travelers** | **$656 USD** |
| Hotel | **$125 USD** per room per night × **2 rooms** × **4 nights** | **$1,000 USD** |
| Activities | **$35 USD** per traveler × **2 travelers** | **$70 USD** |
| Shared fuel | **40 miles** ÷ **20 miles per gallon** × **$5 USD per gallon** | **$10 USD** |
| Group estimate | Flight + hotel + activities + shared fuel | **$1,736 USD** |
| Average | **$1,736 USD** ÷ **2 travelers** | **$868 USD per traveler** |

Flight cost uses the displayed round-trip fare per traveler times traveler count. Hotel cost uses the nightly room rate times rooms times selected hotel nights. Activity cost is the entered per-traveler amount times traveler count. Fuel is a shared trip cost and is not multiplied by travelers. Budget remaining, over-budget amount, and percentage are shown only when the estimate is complete; the percentage is unavailable for a **$0 USD** budget.

## Run the validation suite

The dependency-free browser runner exercises the actual `index.html` form and rendered results; it does not duplicate the calculation formulas.

1. Start the local server using the command above.
2. Open [http://127.0.0.1:8000/tests/validation.html](http://127.0.0.1:8000/tests/validation.html).
3. Wait for the case table and final pass/fail summary. The suite contains **90 individually identified automated cases**.

The test methodology, per-case expectations and observed results, supplementary malformed-number browser checks, and limitations are documented in [VALIDATION.md](VALIDATION.md).

## Data sources and attribution

- The global airport directory is fetched from the [OurAirports public airport data](https://github.com/davidmegginson/ourairports-data) CSV at runtime. A curated city-to-airport list keeps common searches usable if that request is unavailable.
- The app includes an [OpenStreetMap copyright attribution link](https://www.openstreetmap.org/copyright). Airport-directory access does not imply live route or fare data.
- Activity suggestions are a locally maintained static catalog with attraction/official-site links. Link availability, admissions, hours, and schedules are not checked or represented as live.
- Configured flight fares, fallback fares, hotel examples, and driving routes are illustrative sample values. Users supply their own hotel, activity, and fuel assumptions.

## Deployment

To publish with GitHub Pages:

1. Open the repository's **Settings → Pages**.
2. Set the build source to **Deploy from a branch**.
3. Select the `main` branch and the repository root (`/`) folder, then save.
4. Wait for the Pages deployment workflow to finish and open the URL GitHub reports in the Pages settings.
5. Verify the app, screenshots, and validation runner at the published site before sharing the URL.

The expected project-site URL, `https://bobostrig.github.io/270_hard_hat_hackers_project/`, returned **HTTP 404** when checked on **December 6, 2026**. No deployed URL is claimed as verified.

## Team contributions

Attribution below is based on repository commits and the matching individual prompt logs:

| Team member | Documented contribution |
|---|---|
| **Max Whitmore** | Created and iterated on the initial single-page app mockup, visual theme, city autocomplete, airport/flight interaction, and early project specification. Evidence includes commits `a9192ee` and `4342d1f` and [Max's prompt log](prompt-logs/maxwhit.md). |
| **Ethan Thompson** | Developed the project instructions/specification and later implemented the airport-directory and labeled-estimate work, followed by project stages three through five. Evidence includes `68122aa`, `4908f28`, `39e6853`, and `31d4e40` and [Ethan's prompt log](prompt-logs/bobostrig.md). |
| **Sawyer Schenewark** | Implemented comprehensive trip validation and the interactive cost/budget calculator, then added the destination activity catalog and hotel-rate attribution fix. Evidence includes `ebeebe1`, `5e7773b`, and `ec3b616` and [Sawyer's prompt log](prompt-logs/Texastornado3.md). |

## Known limitations and submission status

- Flight fares, hotel rates, gas prices, and driving routes are not live provider data or quotes.
- Airports are selected from a directory/curated list; the app does not guarantee that each is the geographically closest or best airport.
- Driving routes use configured examples or labeled generic guesses; they do not represent measured routes or current traffic.
- Activity and hotel examples are static. Unsupported destinations do not receive unrelated attraction data.
- External attraction links were not individually checked for current availability.
- The expected GitHub Pages URL was not live at the time checked. Pages setup and the published-site smoke test remain manual submission tasks.

See [spec.md](spec.md) for the full requirements and implementation status, and [PRESENTATION.md](PRESENTATION.md) for a sample live demo and likely review questions.
