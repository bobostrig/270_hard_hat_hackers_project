# Hard Hat Hackers: Travel Planning Proposal

**Status:** Proposal for a front-end travel-planning app.

## Purpose

Help travelers compare flights and plan estimated trip costs. Travelers enter a departure city or airport, a destination city, departure and return dates, and traveler count. The app shows nearby airport choices, flight options, driving and fuel estimates, and optional hotel and activity suggestions. “Cheapest flight” means the lowest fare among the options shown; hotel, activity, and driving costs are separate from flight comparisons.

## Users

- **Travelers:** Plan personal trips and compare flight and trip-cost estimates.
- **Trip organizers:** Review estimates for multiple travelers and shared trip costs.
- **Business travelers:** Compare trip options for work travel.

## Inputs

- **Departure city or airport (required).**
- **Destination city (required).** This is also the visiting city for driving estimates.
- **Departure and return dates (required).** The return date must be after the departure date; trip length is derived from these dates.
- **Number of travelers (defaults to 1 traveler):** a positive whole-number count.
- **Total trip budget (optional):** the budget for the whole group, in US dollars.
- **Hotel cost (optional):** user-entered nightly room rate in US dollars or a selected fictional sample rate, and a positive whole-number room count. Hotel nights default to the trip dates; alternatively enter a positive whole-number count manually. Manual nights remain unchanged when trip dates change. Do not assume room occupancy.
- **Activity cost (optional):** user-entered total activity cost per traveler, in US dollars.
- **Fuel assumptions:** editable vehicle fuel economy in miles per gallon and gas price in US dollars per gallon; clearly identify these as user assumptions.
- **Activity interests (optional).**
- **Hotel preferences (optional).**
- **Departure-airport flexibility (optional):** the maximum driving distance, in miles, from the departure city for considering alternate departure airports.

## Calculations and rules

- **Validate trip details:** Require departure and destination locations and valid departure and return dates. Use the default traveler count when none is entered; reject counts that are not positive whole numbers.
- **Validate cost assumptions:** Accept non-negative hotel, activity, gas-price, and budget amounts (including explicit zero where optional); require a positive whole-number room count when entered and fuel economy of at least 0.01 MPG. Blank optional hotel or activity costs remain unavailable rather than becoming zero.
- **Select airports:** Search the OurAirports CSV directory by airport, city, or airport code, supplemented by the built-in curated city-to-airport list. Show up to two available choices for each entered city; if no directory or curated match exists, identify the airport placeholder as a guess. These choices are not guaranteed to be the closest airports. When departure-airport flexibility is entered, also consider departure airports within that estimated driving-distance limit.
- **Compare flights:** For each displayed departure and arrival airport combination, show its configured illustrative fare when present, or a fixed $450 USD round-trip fare estimate per traveler when no pair-specific sample is available. Identify the lowest displayed value as the lowest displayed sample or estimate. Do not include hotel, activity, or driving costs in this comparison.
- **Estimate driving and fuel:** Estimate driving distance for each trip leg: departure city to departure airport; arrival airport to destination; destination to the return departure airport; and arrival airport to the departure city. Use configured sample route values when present; otherwise use a fixed best guess of 18 miles and 30 minutes for the first airport option or 32 miles and 50 minutes for the second. Label generic values as best guesses, not measured or live routes. Calculate fuel cost as miles divided by the disclosed vehicle fuel-efficiency assumption in miles per gallon, multiplied by the disclosed US gas price in dollars per gallon. Show the assumptions and their source or date when available. If an airport choice or fuel assumption is unavailable, label the affected estimate unavailable.
- **Estimate trip costs:** Calculate a sample round-trip flight fare per traveler times traveler count; hotel rate per room per night times rooms times the selected automatic or manual hotel nights; activity cost per traveler times traveler count; and shared fuel cost as total route miles divided by MPG times gas price (do not multiply shared fuel by travelers). Show per-traveler and group estimates with included components identified. Do not invent hotel occupancy or other pricing assumptions. An explicitly entered zero is a known cost; a blank cost is unavailable. Show an available subtotal, not a complete total, when any expected component is unavailable.
- **Compare against budget:** For a complete group estimate and optional group budget, show remaining or over-budget amount and percentage of budget used, with a labeled progress indicator. Do not divide by a zero-dollar budget; explain when the percentage is unavailable. If the estimate is incomplete, show the available subtotal and explain that definitive remaining/over-budget amounts are not calculated.
- **Distinguish estimates from prices:** Identify configured flight fares and generic fare fallbacks as illustrative estimates, not live provider prices, quotes, or confirmed prices. Identify generic route distances and times as best guesses, not live routes. Identify fictional sample hotel listings and rates as illustrative, and identify manually entered hotel, activity, fuel-efficiency, and gas-price values as user-entered assumptions. Do not present sample hotel rates as live prices or real availability.
- **Handle unavailable data:** Do not present unavailable prices, routes, or estimates as confirmed costs. Explain when results or estimates cannot be provided.

## Outputs

- **Nearby airports:** Up to two available airport choices for the departure city and destination, with driving-distance and time samples or labeled best guesses. Identify unverified airport placeholders as guesses. Include eligible departure-airport alternatives within the entered flexibility limit.
- **Flight options:** The configured illustrative fare or labeled $450 USD generic estimate for each displayed airport combination, with travel dates and round-trip per-traveler basis.
- **Driving and fuel estimates:** Show the legs from home (departure city) to the departure airport, arrival airport to the stay (destination city), stay to the return airport, and arrival airport home. Sample or best-guess distance and time for each leg, plus a total when all legs are available. Disclose that each return drive uses the same distance and time as its corresponding outbound drive. Show vehicle-efficiency and gas-price assumptions and identify generic routes as guesses.
- **Hotel suggestions (optional):** For each curated destination, show two fictional example hotels with sample rates of $120 USD and $180 USD per room per night. Selecting a sample fills the nightly-rate input; travelers enter their own room count. For unlisted destinations, show sample listings as unavailable. Manually editing a selected rate makes it a user-entered assumption.
- **Activity suggestions (optional):** For curated destinations, show real activities and attractions filtered by the user's interest selections. The built-in catalog covers major supported destinations, with at least five attractions per destination, short descriptions, area/context labels, interest categories, and relevant official or attraction links. Do not show admission prices, hours, or availability unless separately sourced. For destinations outside the activity catalog, show no unrelated recommendations and provide destination-specific external search links instead.
- **Estimated trip cost:** An expense breakdown with flight, hotel, activity, and shared fuel costs; per-traveler average and group total when complete; an available subtotal and clear incomplete status otherwise. Show a labeled bar for each component and identify sample fares and user assumptions.
- **Budget comparison:** A progress indicator and, for a complete group estimate, amount remaining or over budget and percentage used. For an incomplete estimate, show the available subtotal and explain that definitive comparison is incomplete.

## Screens

The responsive trip-planning screen lets travelers enter their departure city or airport, destination, departure and return dates, traveler count, and optional budget and preferences. After submission, show airport and flight choices, driving and fuel estimates, a trip-cost overview, and a destination image. Present hotel and activity suggestions as separate, clearly labeled options. Keep labels, results, and feedback readable and usable on desktop and mobile screens.

## Platform and structure

The app is a responsive web page hosted on GitHub Pages and implemented in a single `index.html` file. This proposal covers the front-end interface; live flight, hotel, activity, gas-price, and route data depend on external sources and are not guaranteed by a static page alone. Display prices in US dollars, distances in miles, driving time in minutes or hours, fuel efficiency in miles per gallon, and label every displayed number with its unit or meaning.

## Out of scope

- Booking or purchasing flights, hotels, or activities; handling reservations, payments, or cancellations.
- Guaranteeing live availability or fares, or claiming a displayed flight is the cheapest available in the market.
- Full itinerary management or real-time travel services such as navigation, traffic, and disruption alerts.
- User accounts, group collaboration, and administrator or travel-data management workflows.
- Safety hazard reporting, report status tracking, and related compliance functions.

## Validation plan

For each check, record the inputs, expected behavior, observed behavior, and pass or fail result. Capture screenshots or output when they help show the result.

- **Valid trip:** Enter departure and destination locations, valid travel dates, and a traveler count. Confirm the search and results reflect those values; confirm the default is 1 traveler when the count is omitted.
- **Invalid trip inputs:** Try missing locations or dates, a return date on or before departure, malformed dates, and zero, negative, fractional, or malformed traveler counts. Confirm invalid searches are prevented with clear feedback.
- **Airport selection:** Search for curated and CSV-backed airports by city, airport name, and code. Confirm curated results remain searchable when the CSV is unavailable, unknown cities are identified as guesses, and displayed choices include distance and time units. Check departure-airport flexibility against the displayed estimates.
- **Flight comparison:** Supply multiple airport-pair fares and verify the lowest displayed fare is identified. Try ties and missing pair-specific prices; confirm ties are handled consistently and missing pairs use the labeled $450 USD estimate. Confirm trip add-on costs do not affect flight comparison and no estimate is described as a live or confirmed fare.
- **Fuel estimates:** Use known route distances, editable vehicle-efficiency assumptions, and gas prices to verify each leg and the combined estimate. Try zero MPG, negative or malformed gas prices, missing assumptions, and missing route data; confirm invalid assumptions are rejected, missing routes use labeled generic estimates, and missing airport choices or fuel assumptions do not become complete fuel costs.
- **Trip cost and budget:** Independently verify sample round-trip fare × travelers, hotel rate × rooms × automatic or manually entered nights, activity cost × travelers, shared fuel (not multiplied by travelers), group totals, and per-traveler averages. Verify automatic nights follow date changes, manual nights persist across date changes, switching modes updates the hotel cost, and blank, zero, negative, fractional, or malformed manual nights are invalid. Test under-budget, exact-budget, over-budget, zero budget, explicit zero costs, blank/missing components, and partial hotel details. Confirm complete estimates show correct comparisons and incomplete estimates show only an available subtotal without a definitive remaining/over-budget result.
- **Optional preferences and suggestions:** Test blank and populated activity interests, hotel preferences, and airport flexibility. Confirm optional values do not block a valid search and suggestions remain separate from flight comparison. Test at least five curated destinations, interest filtering, an unsupported destination, hotel sample selection, manual hotel-rate editing, and destination-banner consistency.
- **Labels and layout:** Confirm prices use US dollars, distances use miles, fuel efficiency uses miles per gallon, and every displayed number has its unit or meaning. Check desktop and mobile layouts for readable, usable inputs, results, labels, and feedback.
- **Unavailable or malformed results:** Simulate an unavailable airport directory, no airport match, and malformed result fields. Confirm curated airport search remains usable, unknown airport placeholders and generic estimates are labeled, and the app gives understandable feedback without showing broken or confirmed prices.
- **Cheapest-flight claim:** Use controlled sample results to verify the cheapest option among displayed flights. This check cannot establish that the fare is cheapest in the live market.

## Building stages

Build the app in five stages. Walk through the app as a traveler at each stage and record the inputs, expected behavior, observed behavior, and pass or fail result before moving on.

1. **Data-source feasibility and trip form:** Identify authorized flight and hotel data providers that cover commercial passenger airports worldwide, including the United States. Confirm that their terms permit the intended use, they support browser access without exposing secret credentials, and they provide price freshness, source attribution, and pricing-basis information. Do not scrape Google or other provider websites. Build the page shell and trip form. Walk through a valid and invalid trip; verify required fields, date order, traveler-count default, and optional preferences. Use clearly labeled sample prices during development.
2. **Airport and flight search:** Add a global commercial-airport directory searchable by airport, city, or airport code, then connect a flight-price source that passed Stage 1. Walk through US and international searches; verify airport coverage, alternate-departure limits, supported routes, fare attribution, retrieval time, pricing basis, ties, unsupported routes, and missing or malformed fares. Never present sample fares as live prices.
3. **Driving and fuel estimates:** Add driving routes and fuel calculations with disclosed assumptions and units. Walk through all four trip legs; verify each calculation and total, then simulate unavailable routes or assumptions and confirm affected estimates are labeled unavailable.
4. **Hotel prices and trip totals:** Provide selectable fictional hotel listings with clearly labeled sample rates for curated destinations, alongside manual hotel rates, per-traveler and group estimates, and budget comparisons. Walk through a group trip; verify hotel dates, sample price basis, shared-cost handling, under- and over-budget results, and incomplete estimates. Live hotel prices require an authorized provider.
5. **End-to-end validation and release:** Walk through the complete trip on desktop and mobile, including US and international airport searches. Test unavailable providers, unsupported routes, stale or malformed results, and number labels. Confirm every production flight and hotel price is attributed to its provider with retrieval time and pricing basis. Do not claim guaranteed prices or a market-wide cheapest fare.

For production prices, use only authorized travel-data providers. Google Flights is a consumer search product, and Google's Hotel Prices APIs are partner tools for providing hotel prices to Google; neither is assumed to be a general-purpose price feed for this app. Do not scrape Google or other provider websites. Do not claim configured sample fares, generic fare fallbacks, or fictional sample hotel rates are live prices, quotes, or confirmed prices. Never expose secret provider credentials in the static page. If no authorized provider supports safe browser access, keep live flight and hotel prices unavailable and use only clearly labeled illustrative estimates and user-entered assumptions. Airport-directory coverage is separate from price coverage: an airport may be searchable even when no provider returns a price for it.

## Current implementation status

This status records the delivered front-end behavior without removing the production-provider or release requirements above.

| Area | Status | Implementation and remaining limitation |
|---|---|---|
| Trip form, input validation, and manual cost calculator | **Implemented** | Required trip inputs, one-traveler default, whole-number counts, UTC-based date duration, optional cost assumptions, automatic/manual hotel nights, complete totals, incomplete subtotals, and budget boundaries are implemented and covered by the browser suite. No booking or persistent itinerary storage is provided. |
| Airport directory and flexibility | **Partial** | OurAirports CSV search and a curated city-to-airport list are available, with selectable options and a departure-flexibility filter. The list is not guaranteed to contain the two geographically closest airports; the directory depends on a network request. |
| Flight comparison | **Partial** | Configured sample fares and a labeled **$450 USD** fallback estimate are compared among displayed airport pairs. No live fare provider, retrieval time, confirmed quote, or market-wide cheapest result is available. |
| Driving and fuel estimates | **Partial** | Fuel arithmetic and assumptions are implemented. Route distances and times come from configured examples or explicitly labeled generic best guesses; they are not live routing data. |
| Hotel suggestions and cost | **Partial** | Fictional sample hotel rates and user-entered hotel assumptions, rooms, and night counts feed the calculator. No real hotel inventory, occupancy, or live hotel price is supplied. |
| Activity suggestions | **Implemented for catalog destinations** | The static activity catalog supports **25 destinations**, interest filtering, descriptions, and attraction/official-site links. Unsupported destinations receive no unrelated recommendations and instead get destination-specific search links. Admissions, hours, and availability are not supplied. |
| Responsive display | **Implemented and browser-checked** | The validation runner checks narrow viewports at **320 CSS pixels** and **375 CSS pixels** with no horizontal document overflow. |
| Authorized live providers and production readiness | **Unavailable / incomplete** | No authorized live flight, hotel, gas-price, or routing provider is connected. Provider feasibility and credential-safe integration remain unresolved; the app must continue to label static values as samples and assumptions. |
| GitHub Pages deployment | **Not verified** | The expected project-site URL returned HTTP 404 when checked on **December 6, 2026**. Configure Pages and verify the resulting deployment manually before reporting a deployed URL. |

## Validation evidence map

The repeatable browser runner is [tests/validation.html](tests/validation.html), with its test logic in [tests/validation.js](tests/validation.js). It drives the actual application inputs and reads the rendered application outputs; its expected calculation values are independently derived in [VALIDATION.md](VALIDATION.md). Case identifiers below refer to that report.

| Existing validation-plan area | Executed cases |
|---|---|
| Valid trip and default traveler count | T01–T02 |
| Required fields, traveler counts, invalid date ordering, and date boundaries | T03–T16, T37 |
| Airport selection, flexibility, directory search, and unavailable airport placeholders | T21–T22, T60–T64, T87–T89 |
| Sample flight calculations and lowest displayed sample fare | T38–T40, T60–T61, T65, T89 |
| Fuel assumptions, validation, route changes, and shared-fuel handling | T30–T34, T41–T43, T51, T60–T61, T89 |
| Hotel/activity calculations, automatic/manual nights, and incomplete components | T23–T29, T35–T36, T44–T50, T58–T59, T71–T73, T78–T80 |
| Budget boundaries and incomplete comparisons | T17–T19, T50–T59 |
| Destination recommendations, interests, hotel attribution, and unsupported destinations | T66–T74, T81–T86, T90 |
| Responsive display and JavaScript runtime errors | T75–T77 |
| Malformed numeric values typed into native number fields | Supplementary browser cases M01–M08 in [VALIDATION.md](VALIDATION.md) |

The automated suite does not establish live fare accuracy, hotel availability, external link availability, measured route accuracy, or a market-wide cheapest flight. Those provider-dependent checks remain unavailable and must not be reported as passed.
