EventEase – Event Planning Platform
EventEase is a simple, responsive event planning and management website built using HTML, CSS, and JavaScript. It provides one place to create and manage events, review attendee registrations, and view event activity.

This version is a frontend-only project. It uses the browser's localStorage to save event, registration, and notification data on the current device and browser.
Features
- Dashboard: View total events, upcoming events, registrations, and pending requests.
- Event management: Create, view, edit, and delete events.
- Event details: Add an event name, category, date, location, capacity, status, and description.
- Search and filters: Search events and filter by category or status.
- Event registration: Attendees can submit a registration request using their name and email address.
- Registration management: Review requests and approve or reject pending registrations.
- Notifications: Display recent activity such as event creation and registration updates.
- Responsive design: Layout adapts to desktop, tablet, and mobile screens.
- Browser storage: Keep data after refreshing the page using localStorage.
Technologies Used
- HTML5 – page structure and forms
- CSS3 – styling, layout, and responsive design
- JavaScript – event handling, search, filters, registration workflow, and browser storage
- Google Fonts – DM Sans and Manrope (internet connection required to load these fonts)
Project Structure
EventEase/
├── index.html       # Main website structure
├── style.css        # Website design and responsive layout
├── script.js        # Website functionality and localStorage logic
└── README.md        # Project documentation
How to Run the Project
Option 1: Open directly
1. Download or clone this project.
2. Open the EventEase folder.
3. Double-click index.html.
4. The website will open in your default browser.
Option 2: Run with Visual Studio Code
1. Open the EventEase folder in Visual Studio Code.
2. Make sure the three files (index.html, style.css, and script.js) are in the same folder.
3. Install the Live Server extension if it is not already installed.
4. Right-click index.html.
5. Select Open with Live Server.
No Python, Flask, Node.js, database, or package installation is required for this frontend version.
How to Use
1. Open the dashboard to view the event statistics.
2. Select Create Event to add an event.
3. Enter the event details and save it.
4. Use the search box or category and status filters to find events.
5. Select Register on an upcoming event to submit an attendee request.
6. Open the Registration requests section to approve or reject pending requests.
7. Edit or delete an event using the corresponding buttons.
The dashboard and notifications update when you make changes.
Data Storage
EventEase uses the browser's localStorage:
- eventease_events_v1 – event records
- eventease_registrations_v1 – registration records
- eventease_notifications_v1 – recent notifications
Data is stored only in the current browser on the current device. It is not automatically shared with other users or devices. Clearing browser site data may remove saved project data.
Current Project Limitations
This is a frontend demonstration, not a complete production event management system.
- The role selector (Admin, Organizer, Staff, Attendee) is a demonstration control; it does not provide separate permissions.
- There is no real login, authentication, or secure user account system.
- There is no central database or server-side API.
- Registrations and notifications are stored locally in the browser.
- Notifications appear inside the website; email and SMS notifications are not configured.
A backend and database would be needed for secure accounts, role-based permissions, and shared data across multiple users.
Future Improvements
- Add a backend API and central database.
- Implement secure login and role-based access control.
- Add event approval workflows and separate dashboards for each role.
- Add email notifications and event reminders.
- Add reports and export options.
- Deploy the application using a public hosting service.
Project Purpose
EventEase demonstrates the core frontend concepts of an event planning platform: creating and managing records, handling forms, validating user input, searching and filtering data, updating registration statuses, and saving information in browser storage.
Project: EventEase – Event Planning Platform
Frontend: HTML, CSS, JavaScript
Storage: Browser localStorage
