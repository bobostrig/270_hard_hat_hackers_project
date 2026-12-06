# Waypoint validation report

## Method and reproduction

The permanent runner at [tests/validation.html](tests/validation.html) loads the actual [index.html](index.html) in a same-origin frame, drives its form fields and event handlers, and checks the application's rendered results. It has no test-framework dependency and does not reproduce the application's calculation logic. Deterministic built-in airport, fare, and route examples are used for arithmetic cases; the external airport CSV is not needed for those calculations.

From the repository root, run:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/tests/validation.html](http://127.0.0.1:8000/tests/validation.html). Wait for the results summary. Each case shows its inputs, expected result, observed result, and status. Stop the local server with **Ctrl+C**.

## Executed summary

| Test type | Inputs and coverage | Expected | Observed | Status |
|---|---|---|---|---|
| Automated browser suite | **90 individually identified cases** against the application form and results | All defined input, calculation, airport, activity, and layout checks pass | **90 passed, 0 failed** | PASS |
| JavaScript runtime check | Interactions in the **90-case** run | No app runtime errors or unhandled rejections | **0 captured runtime errors** | PASS |
| Malformed-number browser checks | Typed incomplete numeric tokens in **8 number fields** | Browser reports `badInput`; app shows the corresponding validation error | All **8** showed `badInput=true` and the expected field-specific error | PASS |
| Responsive viewport checks | **375 CSS pixels** and **320 CSS pixels** | No horizontal document overflow | Document scroll width matched available client width at both widths | PASS |
| Desktop/mobile screenshot review | Completed sample trip and exact-budget state | Readable layouts and a complete labeled estimate | Captured desktop and mobile images; both show the **$1,736 USD** group estimate | PASS |
| Live-provider / deployment verification | External airfare/hotel/routing providers; expected Pages URL | Do not claim unavailable data as tested | No live price provider is connected; expected GitHub Pages URL returned HTTP 404 on **December 6, 2026** | NOT AVAILABLE |

The current automated suite produced a browser warning when assigning an invalid native date (`2027-02-30`) in case T37. The browser cleared the date field as expected; this was not a JavaScript runtime error.

## Independently calculated representative values

The app's sample SLC–SFO data supplies **$328 USD** per round-trip fare per traveler and four configured driving legs totaling **40 miles**.

| Component | Independent calculation | Expected | Actual |
|---|---:|---:|---:|
| Flight group cost | **$328 USD** × **2 travelers** | **$656 USD** | **$656.00 USD** |
| Hotel | **$125 USD** per room per night × **2 rooms** × **4 nights** | **$1,000 USD** | **$1,000.00 USD** |
| Activities | **$35 USD** per traveler × **2 travelers** | **$70 USD** | **$70.00 USD** |
| Shared fuel | **40 miles** ÷ **20 miles per gallon** × **$5 USD per gallon** | **$10 USD** | **$10.00 USD** |
| Complete group estimate | **$656 USD + $1,000 USD + $70 USD + $10 USD** | **$1,736 USD** | **$1,736.00 USD** |
| Average per traveler | **$1,736 USD** ÷ **2 travelers** | **$868 USD** | **$868.00 USD** |
| Exact-budget state | **$1,736 USD** estimate and **$1,736 USD** budget | **100.0%** used; **$0 USD** remaining | **100.0%**; **$0.00 USD** remaining |

## Case-by-case automated results

Every automated case below passed in the final run. The complete unabridged observed strings are shown in the runner's results table.

| Case | Inputs | Expected result | Actual observed result | Status |
|---|---|---|---|---|
| T01 | Default valid trip; submit | Four nights and one traveler; updated results | Four nights, one traveler; trip details updated | PASS |
| T02 | Empty traveler count; submit | Default to one traveler | Field became `1`; summary showed one traveler | PASS |
| T03 | Zero travelers | Reject; positive whole-number error | Positive whole-number error; field marked invalid | PASS |
| T04 | Negative travelers | Reject | Positive whole-number error | PASS |
| T05 | Fractional travelers | Reject | Positive whole-number error | PASS |
| T06 | Unsafe integer `9007199254740992` travelers | Reject | Positive whole-number error | PASS |
| T07 | Blank departure city | Require departure | “Enter a departure city or airport.” | PASS |
| T08 | Blank destination | Require destination | “Enter a destination city.” | PASS |
| T09 | Blank departure date | Require departure date | “Choose a departure date.” | PASS |
| T10 | Blank return date | Require return date | “Choose a return date.” | PASS |
| T11 | Return equals departure | Reject date order | “Return date must be after the departure date.” | PASS |
| T12 | Return precedes departure | Reject date order | “Return date must be after the departure date.” | PASS |
| T13 | March 13–15, 2027 | Two nights across spring DST boundary | Two nights | PASS |
| T14 | November 6–8, 2027 | Two nights across fall DST boundary | Two nights | PASS |
| T15 | February 28–March 1, 2028 | Two nights across leap day | Two nights | PASS |
| T16 | Automatic hotel mode; return May 20, 2027 | Six nights; hotel cost updates | Six nights; **$600 USD** for one room at **$100 USD** per night | PASS |
| T17 | Negative **$1 USD** budget | Reject | Non-negative budget validation error | PASS |
| T18 | Complete estimate; **$0 USD** budget | Valid zero; percentage unavailable | Over-budget state; percentage unavailable for zero budget | PASS |
| T19 | Blank budget | No budget comparison; estimate can be complete | “No group budget entered”; complete estimate retained | PASS |
| T20 | Negative airport-flexibility miles | Reject | Non-negative distance validation error | PASS |
| T21 | Zero-mile flexibility | Keep primary departure; exclude alternate | SLC shown; PVU excluded | PASS |
| T22 | **50 miles** flexibility | Include PVU within configured **48-mile** sample | PVU shown | PASS |
| T23 | Negative hotel rate | Reject | Non-negative hotel-rate validation error | PASS |
| T24 | **$0 USD** hotel rate and two rooms | Treat zero as known | Hotel cost **$0.00 USD**; user assumption | PASS |
| T25 | Zero hotel rooms | Reject | Positive whole-number room error | PASS |
| T26 | Fractional hotel rooms | Reject | Positive whole-number room error | PASS |
| T27 | Hotel rate but no room count | Do not count as zero | Hotel component unavailable | PASS |
| T28 | **$0 USD** activity cost per traveler | Treat zero as known | Activity cost **$0.00 USD**; user assumption | PASS |
| T29 | Negative activity amount | Reject | Non-negative activity validation error | PASS |
| T30 | **0 MPG** | Reject | Minimum **0.01 MPG** validation error | PASS |
| T31 | Negative MPG | Reject | Minimum **0.01 MPG** validation error | PASS |
| T32 | **$0 USD** gas per gallon | Accept and calculate zero fuel | Fuel **$0.00 USD** | PASS |
| T33 | Negative gas price | Reject | Non-negative gas-price validation error | PASS |
| T34 | Blank fuel economy | Reject required assumption | Minimum **0.01 MPG** validation error | PASS |
| T35 | Hotel rate `1e308`, two rooms, four nights | Prevent product overflow from becoming a total | Hotel unavailable; estimate incomplete | PASS |
| T36 | Activity rate `1e308`, two travelers | Prevent product overflow from becoming a total | Activities unavailable; estimate incomplete | PASS |
| T37 | Invalid date February 30, 2027 | Clear invalid native date and reject | Date field cleared; departure-date error shown | PASS |
| T38 | One traveler; SLC–SFO | Flight **$328 USD** | **$328.00 USD** | PASS |
| T39 | Two travelers; SLC–SFO | Flight **$656 USD** | **$656.00 USD** | PASS |
| T40 | Three travelers; SLC–SFO | Flight **$984 USD** | **$984.00 USD** | PASS |
| T41 | **40 miles**, **25 MPG**, **$4 USD/gallon** | Fuel **$6.40 USD** | **$6.40 USD** | PASS |
| T42 | **40 miles**, **25 MPG**, **$5 USD/gallon** | Fuel **$8 USD** | **$8.00 USD** | PASS |
| T43 | **40 miles**, **20 MPG**, **$4 USD/gallon** | Fuel **$8 USD** | **$8.00 USD** | PASS |
| T44 | **$125 USD/night**, two rooms, four automatic nights | Hotel **$1,000 USD** | **$1,000.00 USD** | PASS |
| T45 | **$125 USD/night**, two rooms, three manual nights | Hotel **$750 USD** | **$750.00 USD** | PASS |
| T46 | Three manual nights; change dates to six nights | Manual night count persists; hotel **$750 USD** | Three nights; **$750.00 USD** | PASS |
| T47 | Automatic mode; change dates to six nights | Hotel **$1,500 USD** | Six nights; **$1,500.00 USD** | PASS |
| T48 | **$35 USD** activity per traveler; two travelers | Activity group cost **$70 USD** | **$70.00 USD** | PASS |
| T49 | **$0 USD** activity per traveler; two travelers | Known activity cost **$0 USD** | **$0.00 USD** | PASS |
| T50 | Two travelers; full sample assumptions | Group total **$1,736 USD** | **$1,736.00 USD** | PASS |
| T51 | Four travelers; same route and fuel assumptions | Shared fuel remains **$10 USD** | Fuel **$10.00 USD**; total **$2,462.00 USD** | PASS |
| T52 | Two travelers; complete **$1,736 USD** total | Average **$868 USD** per traveler | **$868.00 USD** | PASS |
| T53 | **$1,736 USD** estimate; **$2,000 USD** budget | **$264 USD** remaining; **86.8%** used | Under budget; **$264.00 USD** remaining; **86.8%** | PASS |
| T54 | **$1,736 USD** estimate and budget | Exact budget; **100.0%** used | Exact; **100.0%**; **$0.00 USD** remaining | PASS |
| T55 | **$1,736 USD** estimate; **$1,600 USD** budget | **$136 USD** over; **108.5%** used | Over by **$136.00 USD**; **108.5%** | PASS |
| T56 | Complete estimate; **$0 USD** budget | No percentage division by zero | Over-budget state; percentage unavailable | PASS |
| T57 | Blank budget | No comparison | “No group budget entered.” | PASS |
| T58 | Hotel/activity unavailable; **$1,800 USD** budget | Incomplete, no definitive remainder | Incomplete; remaining/over amount not calculated | PASS |
| T59 | Hotel/activity blank; SLC–SFO | Available subtotal **$334.40 USD** | **$334.40 USD**; incomplete | PASS |
| T60 | Select OAK arrival airport | Fare **$356 USD**; fuel **$9.28 USD** | OAK selected; **$356.00 USD** fare; **$9.28 USD** fuel | PASS |
| T61 | Select PVU departure airport | Labeled **$450 USD** fallback; fuel **$19.52 USD** | Best-guess fare; **$19.52 USD** fuel | PASS |
| T62 | Zero-mile flexibility | Exclude second departure airport | PVU absent | PASS |
| T63 | **50 miles** flexibility | Include PVU | PVU present | PASS |
| T64 | Unknown destination “Atlantis, Unknown” | Label airport placeholder as unverified guess | GUESS placeholder; not verified | PASS |
| T65 | Default SLC–SFO and SLC–OAK fares | Lowest displayed sample **$328 USD**, not market-wide | **$328 USD** lowest displayed; not live/market-wide | PASS |
| T66 | Seattle, Washington | Seattle heading, hotels, activities consistent | Seattle heading/hotel samples/Pike Place Market shown | PASS |
| T67 | London, United Kingdom; submit | Normalize country suffix; London content shown | London heading and London-specific attractions shown | PASS |
| T68 | Reykjavik, Iceland | Honest unavailable message and destination search links | No unrelated attractions; two Reykjavik search links | PASS |
| T69 | San Francisco; museums only | Museum results; omit food-only item | SFMOMA and museum-related result; no Ferry Building | PASS |
| T70 | San Francisco; no interests selected | Show all five catalog items | All five San Francisco attractions shown | PASS |
| T71 | Select **$120 USD** San Francisco sample hotel | Fill rate and retain sample attribution | `120`; fictional sample attribution | PASS |
| T72 | Select sample; edit rate to **$125 USD** | Change attribution to user assumption | “User-entered assumption” | PASS |
| T73 | Select sample hotel; change destination to Seattle | Clear stale rate and show Seattle hotel options | Rate cleared; Seattle sample hotel list shown | PASS |
| T74 | Activity suggestions | Include descriptions, links, and unavailable admissions | Three descriptions, three links, admission unavailable | PASS |
| T75 | **375 CSS pixel** app viewport | No horizontal overflow | **360 CSS pixel** client and document widths | PASS |
| T76 | **320 CSS pixel** app viewport | No horizontal overflow | **305 CSS pixel** client and document widths | PASS |
| T77 | Interact with application after load | No runtime errors or unhandled rejections | No errors recorded | PASS |
| T78 | Manual nights selected; night value blank | Reject | Positive whole-number nights error | PASS |
| T79 | Manual nights = zero | Reject | Positive whole-number nights error | PASS |
| T80 | Manual nights = **1.5 nights** | Reject fractional count | Positive whole-number nights error | PASS |
| T81 | Paris, France | Paris catalog/hotel/heading match | Paris heading, sample hotels, Louvre Museum shown | PASS |
| T82 | Tokyo, Japan | Tokyo attractions and title shown | Tokyo heading and Tokyo National Museum shown | PASS |
| T83 | Sydney, Australia | Sydney attractions and title shown | Sydney heading and Harbour Bridge shown | PASS |
| T84 | Miami, Florida | Miami catalog/hotel/banner match | Miami heading, sample hotels, Vizcaya shown | PASS |
| T85 | San Francisco; food only | Food result without museum-only item | Ferry Building shown; SFMOMA omitted | PASS |
| T86 | Seattle; live music only | Music-related activity shown | Museum of Pop Culture shown | PASS |
| T87 | Search airport directory for SFO | Return matching San Francisco airport | San Francisco International Airport (SFO) shown | PASS |
| T88 | Select SFO search result | Populate a trip location field | San Francisco populated; SFO options rendered | PASS |
| T89 | Unknown destination with no curated airport match | Label generic fare and fuel as guesses | Best-guess **$450 USD** fare and fuel estimate shown | PASS |
| T90 | Unsupported destination hotel recommendations | Do not fabricate listings | “No sample hotels are available for this destination.” | PASS |

## Supplementary malformed-number checks

These eight checks were performed with Playwright keyboard input in native browser number fields. They supplement the in-page suite because its dependency-free JavaScript cannot create a browser-native `validity.badInput` state by assigning a value programmatically.

| Case | Input typed | Expected | Actual observed result | Status |
|---|---|---|---|---|
| M01 | `-` in traveler count | Invalid count message; do not silently treat as a valid count | `badInput=true`; positive whole-number traveler error | PASS |
| M02 | `e` in budget | Invalid optional budget message | `badInput=true`; non-negative budget error | PASS |
| M03 | `e` in flexibility | Invalid distance message | `badInput=true`; non-negative distance error | PASS |
| M04 | `.` in hotel rate | Invalid rate message | `badInput=true`; non-negative hotel rate error | PASS |
| M05 | `-` in room count | Invalid room count message | `badInput=true`; positive whole-number rooms error | PASS |
| M06 | `e` in activity cost | Invalid activity amount message | `badInput=true`; non-negative activity cost error | PASS |
| M07 | `e` in fuel economy | Invalid MPG message | `badInput=true`; minimum **0.01 MPG** error | PASS |
| M08 | `e` in gas price | Invalid gas price message | `badInput=true`; non-negative gas price error | PASS |

## Failures found and disposition

The initial test-runner pass was **73/77**. The four failures were test harness issues: the expected fuel estimates for OAK/PVU did not match the repository's configured sample routes, airport selection carried across tests because the test reset did not explicitly reselect SLC/SFO, and mobile checks incorrectly required document width to equal the outer viewport rather than checking that document width did not exceed the inner client width. The test reset and expectations were corrected.

After adding more destination, airport, and manual-night cases, the next run was **88/90**. Two destination assertions expected attractions filtered out by the default selected interests. The expected items were changed to attractions that the active filter actually displays. These corrections did not weaken application requirements or change app code; they corrected test oracles and isolation.

The final rerun passed **90/90 automated cases**, with **0 captured application JavaScript runtime errors**. The eight malformed-number Playwright checks also passed. No application bug was discovered by this final run, so no application code was changed.

## Not executed / remaining limitations

- Live airfare, hotel pricing, gas-price services, and live driving routes are not integrated; their accuracy and availability cannot be tested.
- Airport-directory outage behavior was not forced during the final browser run. The app has an explicit unavailable status and curated airport entries, but offline behavior should be checked manually.
- External attraction links were not individually opened or checked for current availability.
- Malformed calendar text cannot be assigned to a native date input; the runner verifies that an impossible date is cleared and rejected.
- The expected GitHub Pages address returned HTTP 404 on **December 6, 2026**; Pages setup and a published-site smoke test remain manual.
- A “lowest displayed sample” result is not proof of the cheapest live fare in the market.
