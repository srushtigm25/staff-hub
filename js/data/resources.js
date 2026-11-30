/**
 * RESOURCE / APPLICATION INVENTORY (demonstration).
 * This mirrors docs/resource-inventory-template.csv so it can later move to a Google Sheet.
 *
 * status:
 *   "Placeholder"  organization-specific link not yet confirmed (button disabled)
 *   "Generic"      public sign-in page of a common tool; confirm Code 4 Hood actually uses it
 *   "Approved"     confirmed by Code 4 Hood (none yet)
 * Never put passwords, tokens or private share links in this file if it is hosted publicly.
 */
window.HUB_RESOURCES = [
  { id: "R001", name: "Timekeeping App", category: "Timekeeping", icon: "clock", description: "Clock in and out and submit weekly timesheets.", url: "", access: "All staff, individual login", owner: "Operations (TBC)", status: "Placeholder", lastVerified: "", quick: true },
  { id: "R002", name: "Timesheet Submission Guide", category: "Timekeeping", icon: "file", description: "How and when to submit and correct timesheets.", url: "", access: "All staff", owner: "Operations (TBC)", status: "Placeholder", lastVerified: "" },
  { id: "R003", name: "Payroll Portal", category: "Payroll", icon: "dollar", description: "View paystubs, direct deposit and tax documents (W-2).", url: "", access: "All staff, individual login", owner: "Finance (TBC)", status: "Placeholder", lastVerified: "", quick: true },
  { id: "R004", name: "Payroll Schedule", category: "Payroll", icon: "calendar", description: "Pay dates and timesheet cutoff dates for the year.", url: "", access: "All staff", owner: "Finance (TBC)", status: "Placeholder", lastVerified: "" },
  { id: "R005", name: "Email", category: "Communication", icon: "mail", description: "Organization email account.", url: "https://mail.google.com/", access: "All staff, org account", owner: "IT / Operations", status: "Generic", lastVerified: "", quick: true },
  { id: "R006", name: "Team Calendar", category: "Communication", icon: "calendar", description: "Shared staff and program calendars.", url: "https://calendar.google.com/", access: "All staff, org account", owner: "Operations (TBC)", status: "Generic", lastVerified: "", quick: true },
  { id: "R007", name: "Shared Drive", category: "Shared Documents", icon: "folder", description: "Organization documents, templates and program folders.", url: "https://drive.google.com/", access: "Permissions set per folder", owner: "Operations (TBC)", status: "Generic", lastVerified: "", quick: true },
  { id: "R008", name: "Video Meetings", category: "Communication", icon: "video", description: "Start or join staff and partner meetings.", url: "", access: "All staff", owner: "IT / Operations", status: "Placeholder", lastVerified: "" },
  { id: "R009", name: "Staff Handbook", category: "Human Resources", icon: "book", description: "Policies, expectations and benefits overview.", url: "", access: "All staff", owner: "Executive Director (TBC)", status: "Placeholder", lastVerified: "" },
  { id: "R010", name: "HR Requests", category: "Human Resources", icon: "users", description: "Time off, personal information updates and HR questions.", url: "", access: "All staff", owner: "HR (TBC)", status: "Placeholder", lastVerified: "" },
  { id: "R011", name: "Program Reporting Workbook", category: "Reporting & Analytics", icon: "table", description: "Centralized reporting workbook for all six programs.", url: "", access: "Reporting staff only", owner: "Operations (TBC)", status: "Placeholder", lastVerified: "", quick: true },
  { id: "R012", name: "Power BI Dashboard", category: "Reporting & Analytics", icon: "chart", description: "Program reporting dashboard (in development).", url: "", access: "Leadership and reporting staff", owner: "Operations (TBC)", status: "Placeholder", lastVerified: "" },
  { id: "R013", name: "Website CMS (WordPress)", category: "Website Management", icon: "globe", description: "Update the public Code 4 Hood website.", url: "", access: "Website editors only", owner: "Technical & Operations", status: "Placeholder", lastVerified: "" },
  { id: "R014", name: "Hosting Control Panel", category: "Website Management", icon: "server", description: "Website hosting, domains and email settings.", url: "", access: "Administrators only", owner: "Technical & Operations", status: "Placeholder", lastVerified: "" },
  { id: "R015", name: "Program Management Tracker", category: "Program Management", icon: "clipboard", description: "Program schedules, rosters and session planning.", url: "", access: "Program staff", owner: "Programs (TBC)", status: "Placeholder", lastVerified: "" },
  { id: "R016", name: "Learning Platform Admin", category: "Program Management", icon: "graduation", description: "Manage courses and student learning content.", url: "", access: "Instructors and admins", owner: "Technical & Operations", status: "Placeholder", lastVerified: "" },
  { id: "R017", name: "Staff Training Library", category: "Training", icon: "play", description: "Onboarding videos, tool tutorials and required trainings.", url: "", access: "All staff", owner: "Operations (TBC)", status: "Placeholder", lastVerified: "" },
  { id: "R018", name: "IT Help Request", category: "IT Support", icon: "lifebuoy", description: "Report a technical problem or request access to a tool.", url: "#forms", access: "All staff", owner: "Technical & Operations", status: "Built-in", lastVerified: "" },
  { id: "R019", name: "Password & Account Help", category: "IT Support", icon: "key", description: "Steps to reset your password or recover an account.", url: "#help", access: "All staff", owner: "Technical & Operations", status: "Built-in", lastVerified: "" },
  { id: "R020", name: "Newsletter Platform", category: "Communication", icon: "send", description: "Draft and send the organization newsletter.", url: "", access: "Communications staff", owner: "Communications (TBC)", status: "Placeholder", lastVerified: "" }
];
window.HUB_CATEGORIES = ["Timekeeping", "Payroll", "Human Resources", "Communication", "Shared Documents", "Program Management", "Reporting & Analytics", "Website Management", "Training", "IT Support"];
