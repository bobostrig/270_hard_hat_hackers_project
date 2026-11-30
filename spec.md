# Hard Hat Hackers: Safety Hazard Tracking Proposal

**Status:** Proposal; confirm the product direction with the project team.

## Purpose

This is travel app that helps people plan travel more effciencly. We want it to take your starting location and your desination and how long you will be gone. It will give you the best airport to fly out of that will be the cheapest option. It also help plan some activities you can do and some hotels nearby. 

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

## Outputs-Sawyer

- A list of reports with status, category, location, submission date, assignee, and due date.
- A report detail view showing description, attachments, activity history, and resolution notes.
- A summary of open, overdue, and resolved reports, with counts labeled as reports.
- Confirmation when a report is submitted or updated.

## Screens

We want the screen to pop up with the start location and your ending destination. How long you will be there. I want it to look clean and neat. after that I want it to have a list of different options you have on the left side and a nice picture on the right side of your destination. 

## Platform and structure

- **Platform:** responsive web application usable on phones, tablets, and desktop browsers.
- **Frontend:** browser interface for the screens above.
- **Backend:** authenticated application service that validates submissions and enforces user permissions.
- **Data storage:** persistent records for projects, users, hazard reports, assignments, and status history; photo storage for optional attachments.
- **Structure:** organize the application into presentation, application/service, and data-access layers. Keep authorization and report status rules in the service layer so they apply consistently across screens.
- **Technology choices:** undecided; select frameworks and hosting after the team confirms course constraints and deployment requirements.

## Out of scope-Sawyer

- Emergency dispatch or replacement of site emergency procedures.
- Automated hazard detection from photos or video.
- Payroll, timekeeping, inventory, or contractor billing.
- Regulatory certification or legal compliance determinations.
- Offline synchronization and native mobile applications for the initial proposal.

## Open decisions-Sawyer

- Confirm that construction hazard reporting is the intended product.
- Decide whether authentication is required for the course prototype.
- Set attachment limits, retention rules, and privacy expectations.
- Select implementation technologies and hosting based on course requirements.

## Validations-Sawyer

