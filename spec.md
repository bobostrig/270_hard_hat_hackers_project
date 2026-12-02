# Hard Hat Hackers: Safety Hazard Tracking Proposal

**Status:** Proposal; confirm the product direction with the project team.

## Purpose

This travel-planning app helps travelers compare departure airports and plan a trip. Travelers enter a starting location, destination, travel dates or trip length, and budget. The app presents flight options for price comparison, along with nearby hotel and activity suggestions. The lowest displayed flight price is the cheapest flight option; hotel and activity suggestions are shown separately and are not included in that comparison.

## Users

- **Travelers:** Plan personal trips by entering their departure city, destination, dates, trip length, and budget. They review suggested airports, activities, and nearby hotels.
- **Trip organizers:** Plan trips for families or groups, considering shared dates, budgets, and interests.
- **Business travelers:** Plan work trips around travel dates, budget, and proximity to meetings or other destinations.
- **Administrators:** Maintain the application and manage the travel information or user accounts it depends on. The exact admin responsibilities can be defined as the project’s scope becomes clearer.

## Inputs

- **Departure city or airport (required)**
- **Destination city (required)**
- **Departure and return dates (required)**
- **Number of travelers (required; default: 1)**
- **Total trip budget (optional)**
- **Activity interests (optional)**
- **Hotel preferences (optional)**
- **Departure airport flexibility (optional):** how far the traveler is willing to travel to consider another airport.

## Calculations and rules-Sawyer

- Assign each report a unique identifier and initial status of **Open**.
- Calculate report age as the elapsed time since submission.
- Mark a report **Overdue** when its due date has passed and it is not resolved.
- Track status changes and their timestamps for a basic activity history.
- Do not calculate injury risk scores or claim regulatory compliance in this proposal.

## Outputs

- **Nearby airports:** Show the two closest airports to the departure city and the two closest to the destination city, with estimated driving time and distance.
- **Flight options:** Show the cheapest available flight for each departure and arrival airport combination, with fare and travel dates.
- **Driving and fuel estimates:** Show estimated fuel cost for each leg:
  - Departure city to the departure airport.
  - Arrival airport to the visiting city.
  - Visiting city to the airport for the return flight.
  - Original airport to the departure city after returning home.

  Show the combined fuel estimate for all four legs. The estimate depends on driving distance, vehicle fuel efficiency, and gas price.
- **Hotel suggestions (optional):** Show available hotels near the destination, with location and price information.
- **Activity suggestions (optional):** Show activities near the destination, with location and estimated cost where available.
- **Estimated trip cost:** Show individual and group estimates, identifying included costs such as flights, fuel, hotels, and activities.
- **Budget comparison:** If the traveler enters a total trip budget, show the estimated trip cost and how much it is under or over budget.

## Screens

The main trip-planning screen lets travelers enter a departure location, destination, travel dates or trip length, and budget. After submission, it shows flight and departure-airport choices in a list on the left, with a destination image and trip overview on the right. Hotel and activity suggestions appear as clearly labeled options. The layout should be clean, readable, and usable on desktop and mobile screens.

## Platform and structure

A responsive web app hosted on GitHub Pages and implemented in a single `index.html` file. The initial proposal covers the front-end trip-planning interface; current flight, hotel, and activity availability depends on external data sources and is not guaranteed by a static page alone. Display prices in US dollars, distances in miles, and label every displayed number with its unit or meaning.

## Out of scope

- Booking or purchasing flights, hotels, or activities; handling reservations, payments, or cancellations.
- Guaranteeing live availability or fares, or claiming a displayed flight is the cheapest available in the market.
- Full itinerary management or real-time travel services such as navigation, traffic, and disruption alerts.
- User accounts, group collaboration, and administrator or travel-data management workflows.
- Safety hazard reporting, report status tracking, and related compliance functions.


## Validations


- **Valid trip:** Enter a departure city, destination, valid departure and return dates, and traveler count. Confirm the submitted search and results reflect those values.
- **Invalid trip inputs:** Try missing required locations or dates, a return date before departure, and malformed values. Confirm the app prevents an invalid search and explains what needs correction.
- **Flight price comparison:** Provide multiple flight options and confirm the lowest displayed flight price is identified as cheapest. Try equal prices, missing prices, and malformed prices; confirm ties are handled consistently and unusable prices are not presented as valid comparisons. Hotel and activity costs must not affect the flight comparison.
- **Budget and preferences:** Try an omitted budget, a budget below all displayed fares, and a budget that includes some fares. Confirm the interface handles each case clearly. Repeat with optional activity interests, hotel preferences, and departure-airport flexibility empty and populated; confirm they do not prevent a valid search.
- **Price, distance, and number labels:** Inspect results and trip summaries. Confirm prices are labeled in US dollars, distances in miles, and every displayed number has its unit or meaning, including traveler counts and dates.
- **Responsive layout:** Check the form and results at desktop and mobile screen sizes. Confirm fields, options, labels, and feedback remain readable and usable.
- **Unavailable or hostile results:** Simulate no results, unavailable external data, and malformed result fields. Confirm the app gives understandable feedback and does not show broken or misleading options.
- **Cheapest-flight evidence:** Use controlled sample results to verify the cheapest option among the flights displayed. Because this static front-end does not guarantee live availability, these checks cannot establish that a displayed fare is the cheapest in the market.

The travel-planning requirements above are the basis for these checks. The Sawyer sections describing safety reports conflict with the travel-planning purpose and should be resolved before safety-report behavior is included in validation.
