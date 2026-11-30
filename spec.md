# Hard Hat Hackers: Safety Hazard Tracking Proposal

**Status:** Proposal; confirm the product direction with the project team.

## Purpose

This is travel app that helps people plan travel more effciencly. We want it to take your starting location and your desination and how long you will be gone. It will give you the best airport to fly out of that will be the cheapest option. It also help plan some activities you can do and some hotels nearby. 

## Users

- **Field workers:** report hazards and review their own submissions.
- **Site supervisors:** review reports, assign corrective actions, and update status.
- **Project administrators:** manage project members and review safety activity.

## Inputs

- Project or jobsite name.
- Hazard category and written description.
- Location within the site.
- Optional photo attachment.
- Reporter identity and report date/time, supplied by the signed-in session and system.
- Assigned owner, priority, due date, and resolution notes, supplied during follow-up.

## Calculations and rules

- Assign each report a unique identifier and initial status of **Open**.
- Calculate report age as the elapsed time since submission.
- Mark a report **Overdue** when its due date has passed and it is not resolved.
- Track status changes and their timestamps for a basic activity history.
- Do not calculate injury risk scores or claim regulatory compliance in this proposal.

## Outputs

- A list of reports with status, category, location, submission date, assignee, and due date.
- A report detail view showing description, attachments, activity history, and resolution notes.
- A summary of open, overdue, and resolved reports, with counts labeled as reports.
- Confirmation when a report is submitted or updated.

## Screens

1. **Sign in:** authenticate project members.
2. **Dashboard:** show report counts and recently updated reports.
3. **Report list:** search and filter reports by status, category, and location.
4. **New report:** enter hazard details and optionally attach a photo.
5. **Report detail:** review a report and, for authorized users, assign it or update its status.
6. **Project settings:** manage project members and basic project information (administrator access).

## Platform and structure

- **Platform:** responsive web application usable on phones, tablets, and desktop browsers.
- **Frontend:** browser interface for the screens above.
- **Backend:** authenticated application service that validates submissions and enforces user permissions.
- **Data storage:** persistent records for projects, users, hazard reports, assignments, and status history; photo storage for optional attachments.
- **Structure:** organize the application into presentation, application/service, and data-access layers. Keep authorization and report status rules in the service layer so they apply consistently across screens.
- **Technology choices:** undecided; select frameworks and hosting after the team confirms course constraints and deployment requirements.

## Out of scope

- Emergency dispatch or replacement of site emergency procedures.
- Automated hazard detection from photos or video.
- Payroll, timekeeping, inventory, or contractor billing.
- Regulatory certification or legal compliance determinations.
- Offline synchronization and native mobile applications for the initial proposal.

## Open decisions

- Confirm that construction hazard reporting is the intended product.
- Decide whether authentication is required for the course prototype.
- Set attachment limits, retention rules, and privacy expectations.
- Select implementation technologies and hosting based on course requirements.
