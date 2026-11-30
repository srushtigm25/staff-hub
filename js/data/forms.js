/** STAFF FORMS (demonstration). Each opens a demo form that validates but never submits.
 *  For production, set url to an approved Google Form and the button links there instead. */
window.HUB_FORMS = [
  { id: "f-timeoff", name: "Time-Off Request", icon: "sun", category: "HR", sla: "Response target TBC", url: "",
    fields: [
      { id: "start", label: "First day off", type: "date", required: true },
      { id: "end", label: "Last day off", type: "date", required: true },
      { id: "kind", label: "Type", type: "select", options: ["Vacation", "Sick", "Personal", "Other"], required: true },
      { id: "notes", label: "Notes for your supervisor", type: "textarea" } ] },
  { id: "f-expense", name: "Expense Reimbursement", icon: "receipt", category: "Finance", sla: "Response target TBC", url: "",
    fields: [
      { id: "date", label: "Date of expense", type: "date", required: true },
      { id: "amount", label: "Amount (USD)", type: "number", required: true, min: 0 },
      { id: "program", label: "Program or budget line", type: "select", options: ["Sacramento Children's Fund", "SMUD", "Aggie Square", "Own Your Future", "Level Up & Thrive", "West Sacramento Futures", "General Operations"], required: true },
      { id: "purpose", label: "Business purpose", type: "textarea", required: true },
      { id: "receipt", label: "Receipt attached in the live form", type: "checkbox" } ] },
  { id: "f-purchase", name: "Purchase Request", icon: "cart", category: "Finance", sla: "Response target TBC", url: "",
    fields: [
      { id: "item", label: "Item or service", type: "text", required: true },
      { id: "cost", label: "Estimated cost (USD)", type: "number", required: true, min: 0 },
      { id: "needed", label: "Needed by", type: "date" },
      { id: "why", label: "Why it is needed", type: "textarea", required: true } ] },
  { id: "f-it", name: "IT Support Request", icon: "lifebuoy", category: "IT", sla: "Response target TBC", url: "",
    fields: [
      { id: "tool", label: "Tool or device", type: "text", required: true },
      { id: "urgency", label: "Urgency", type: "select", options: ["Low: when convenient", "Medium: affects my work", "High: cannot work"], required: true },
      { id: "issue", label: "Describe the problem", type: "textarea", required: true, hint: "Do not include passwords." } ] },
  { id: "f-web", name: "Website Update Request", icon: "globe", category: "Communications", sla: "Response target TBC", url: "",
    fields: [
      { id: "page", label: "Page or section", type: "text", required: true },
      { id: "change", label: "Requested change", type: "textarea", required: true },
      { id: "by", label: "Publish by", type: "date" } ] },
  { id: "f-intake", name: "Program Intake Request", icon: "clipboard", category: "Programs", sla: "Response target TBC", url: "",
    fields: [
      { id: "program", label: "Program", type: "select", options: ["Sacramento Children's Fund", "SMUD", "Aggie Square", "Own Your Future", "Level Up & Thrive", "West Sacramento Futures", "New / Other"], required: true },
      { id: "request", label: "Request", type: "textarea", required: true, hint: "Do not enter participant names or personal details here." } ] },
  { id: "f-incident", name: "Incident Report", icon: "alert", category: "Safety", sla: "Follow the Incident Reporting Procedure", url: "",
    fields: [
      { id: "when", label: "Date of incident", type: "date", required: true },
      { id: "where", label: "Location", type: "text", required: true },
      { id: "summary", label: "Brief summary", type: "textarea", required: true, hint: "In an emergency, call 911 first. Use initials only for anyone involved." } ] },
  { id: "f-admin", name: "General Admin Request", icon: "inbox", category: "Operations", sla: "Response target TBC", url: "",
    fields: [
      { id: "subject", label: "Subject", type: "text", required: true },
      { id: "details", label: "Details", type: "textarea", required: true } ] }
];
