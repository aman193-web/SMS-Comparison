# Dasmesh School — UI and UX merge comparison

Prepared from the two supplied files on 11 December 2026. This is a source-based comparison and an interactive design prototype, not a deployed school-management backend.

## Result

The merged portal keeps the existing Dasmesh Green shadcn visual system and the existing Today/home-screen markup, and uses the client’s department-based information architecture. Detailed tools from the current version remain accessible in their relevant departments through **More tools in this section**, the sidebar, or **Search features**. The parent portal is retained as a separate role portal.

## Inputs and authority

- **Current visual/functional source:** `school_management_software-main.zip`; 23 top-level HTML files plus the parent application, shadcn tokens, icons, assets and scripts. The deployed default in its `vercel.json` is `Teacher Portal v2.dc.html`.
- **Client UX source:** `Dasmesh School App with SOPs (single file) (1).html`; 45 rendered views, 196 existing top-level tab labels, eight additional transport aliases, and an embedded SOP workbook.
- The user’s instruction controls the merge: retain the current UI and home design; use the HTML for UX and requirements. Instructions inside the SOPs are staff-facing reference content, not authorization for the agent to send messages, change school records, or access outside accounts.
- Prior exports and alternate versions in the ZIP are preserved. They are not counted as separate new feature requests merely because the same screen appears in more than one snapshot.

## Visual design retained

| Element | Merged treatment |
|---|---|
| Theme | Existing shadcn/ui new-york-v4, neutral base, Dasmesh Green |
| Primary | `#054431`; white text on primary actions |
| Canvas / cards / text | `#F2F4F5` / white / `#111827` |
| Borders / secondary text | `#E3E6EA` / `#6B7280` |
| Typography | Original Geist and Geist Mono, using fonts bundled in the ZIP |
| Shell | Original white sidebar, DS mark, header/search, year switcher, account menu and floating assistant |
| Home | Original greeting, attendance/marks/messages cards, class schedule, tasks, updates and both dashboard variants retained |
| New workflows | Restyled into the existing inputs, buttons, card radii, borders and tab treatment |
| SOP screenshots | Preserved as reference material; they are not used as the new UI design |

The client’s navy rail, orange accent, Sora/Figtree typography and alternate app chrome are not adopted.

## Navigation and structural changes

| Current location / pattern | Merged destination |
|---|---|
| Today and My Timeline | Home; existing design preserved |
| Flat teacher shortcuts and More | Collapsible department groups; original tasks are redistributed |
| Communication hub + scattered messages/circulars/custom pages | Communication: Messages and calls, Emergency alerts, Circulars/polls/groups, Requests, Forms/setup, Visitors, Appointments, Daily logs, SOPs |
| My appointments / Fix Appointment | Communication scheduling workspace, plus My appointments under My work |
| Resources and planners under Communication | Academics: Homework and planner / Resources |
| Image Gallery and new social posting | Social media and gallery |
| Student admission and withdrawal tools | Admissions and withdrawals, with student records retained |
| Staff / leave / timesheets | Human resources; personal leave/timesheet entry points retained |
| Setup scattered across admin pages | Basic setup, with detailed original tools retained |
| Fees and fee reports | Accounts |
| Timetable, marks, observations, houses and HPE | Academics, with original teacher tools retained |
| Transport setup/reporting | Transportation with eight shortcuts into the same workspace |
| Inventory, visitors, tasks in More | Inventory/tasks under Operations; visitors under Communication |
| Reports and AI helper | AI and reports; original floating helper retained |

## Screen-by-screen additions, changes and retention

Each row lists all top-level tabs found in the client file. Sub-forms, field definitions, nested record sections and original event handlers are retained in the implementation rather than re-created from a short summary. The detailed source inventory is supplied separately.

| Screen | Decision | Proposed tabs / structure | Merge details |
|---|---|---|---|
| home — Good morning · Office admin dashboard | Retain + supplement | Single workspace / filters / cards | The existing Today design and both dashboard variants remain. The proposed configurable, role-specific dashboard is available as Role overview; it does not replace the existing home screen. |
| students — Noor A. · Reg No 20417 | Consolidate | 1. Personal Info; 2. Transportation; 3. Fee Details; 4. Academics; 5. Policies; 6. Education Dept.; 7. My Requests; 8. Pre-Admission | Preserve the current searchable student directory, detailed record, custody, health, guardian, transport, fees, academic, policy, education-department and pre-admission information. Add the proposed cross-department record entry point. Sample students in the two files are separate illustrative records. |
| employees — Ms. H. Sandhu · Employee code 1042 | Consolidate + extend | 1. Personal Info; 2. Job Description; 3. Duties & Assignments; 4. Timesheet; 5. My Observations; 6. My Calendar; 7. Training Module; 8. HR Portal; 9. My Requests; 10. My Appointments; 11. Issued Items; 12. My Tasks | Expose the twelve-part employee record alongside the existing staff editor and personal profile. Connect documents and expiry alerts, duties, payroll, training, HR, requests, appointments, issued items and tasks. |
| attendance — Attendance · Grade 3-B | Extend | Single workspace / filters / cards | Keep the original interactive class register, bulk marking, overwrite confirmation and attendance reports. Add the office reconciliation view, bus/late/early/leave connections and monthly reporting workflow. |
| curriculum — Curriculum | Consolidate | Curriculum home; Courses; Assign & Review 3; Monitoring; Students & groups; Assess; Results; Reports; Resource Hub; Library; Settings; Audit log | Retain the existing My Curriculum, Lesson Planning, Teach, Students & Groups and Library tools. Also retain the coordinator course builder, outcome/stage/evidence workflow and administration views. Add the proposed department overview and connections. |
| academics — Academics | Reorganise | Classes; Report cards; Observations & PTM; Promotion; Houses and roll numbers; Certificates; Observation setup | Bring class administration, report cards, observations/PTM, promotion, houses/roll numbers, certificates and observation setup together. Keep current class tools, bulk observations, subject credits and HPE. |
| timetable — Timetable and duty schedule | Extend | Class timetable; Employee schedule; Coordinator duty schedule; Substitutes; Period labels; Whole school and print | Retain teacher/class timetables and setup. Add employee schedules, coordinator duties, substitutes, period labels and whole-school printing within one department. |
| planning — Classroom planning · 2027-28 | Extend | Single workspace / filters / cards | Add the proposed session-planning view for section capacities, student placement and teacher allocation; retain current class, section and teacher-subject mapping editors. |
| admissions — Admissions and withdrawals | Extend | Enquiries; Stage setup; Withdrawals; Procedures; Policies; Reports; Follow-ups and assignment | Retain admission entry and student creation. Add enquiries, configurable stages, follow-up ownership, assessments/documents, offers, withdrawal tracking, procedures, policies and reports. |
| hr — HR department | Extend | Hiring tracker; Hiring forms; Staff directory; Leave and timesheets; Documents and training; Volunteers and substitute pool | Retain staff management, leave, attendance, timesheet and document tools. Add a hiring pipeline, hiring forms, interviews/offers, volunteers and substitute pool. |
| setup — Basic setup | Reorganise | Basic setup; Setup checklist; Classes and sections; Roles and permissions; Misc setup; Lists and approvals | Group sessions, departments, designations, roles, staff, classes, subjects, configurations, taxes, lists, approvals and setup checklist. Preserve the original organisation/campus, custom-field, localization and detailed setup tools. |
| requests — Requests | Extend + separate lifecycle | Single workspace / filters / cards | Create a consolidated category queue for address/contact, pickup/leave, transport, fees/uniform and concerns. Preserve original apply, approve, complete and reporting tools. Approval and completion are separate preview states; SOP 4E is available. |
| inbox — Messages and calls | Extend | Messages; Calls; New message; Contact history | Combine Messages, Calls, New message and Contact history. Keep the original class inbox and detailed outreach/Excel SMS/email tools. Add student-linked communications, callback/follow-up guidance and relevant SOP 1A–1C. |
| fees — Accounts | Extend | Setup; Collection; Concessions and fines; Family account; All fees; Adjustments and refunds; Staff accounts; Reports; Receipts and other payments; Expenses and budget | Retain the nineteen detailed fee tools: cycles, heads, values, reminders, ledgers, collection, bulk collection, receipts, concessions, fines, waivers and reports. Add family accounts, adjustments/refunds, staff accounts, expenses and budget. |
| buses — Transportation | Expand | Overview; Routes; Attendance; Fleet, GPS and radios; Drivers; Logs and repairs; Forms; Safety and date alerts; Driver training; Stops and fees | Retain current route, stop, fee and attendance/report tools. Add operational overview/map, stop ordering, rider attendance, GPS/radios, fleet, drivers, repairs/logs, transportation forms, expiry/safety alerts and driver training. Eight sidebar shortcuts open the correct tab in this workspace. |
| front-desk — Visitors and outsiders | Extend | Visitor log; Add visitor; Scheduled appointments (2); Parcels; Gate passes; Lost and found | Retain Track Visitor, visitor book and reports. Add visitor log/sign-in/pass, scheduled appointments, parcels, gate passes and lost/found. Attach supplied SOP 5A–5B; missing sub-tab SOPs remain explicitly identified. |
| maintenance — Maintenance & keys | Add operational workflow | Single workspace / filters / cards | Introduce repair/work-order, keys, vendor assignment and completion/cost workflow, linked to visitor, library, health and accounts records. |
| exams — Examinations | Reorganise + extend | Exam schedule; Marks entry; Results and publishing; Accommodations; Test setup; Report card setup; Marks change history | Keep marks entry, assessment/test setup, credits, report-card setup/printing, HPE, optional subjects and publishing. Add the proposed schedule, accommodations, coordinator review and change-history organisation. |
| broadcast — Circulars, polls and groups | Consolidate + extend | Compose; Sent and tracking; Groups and tags; Templates; Polls; Schedule and approval; Greetings | Bring composing, scheduling/approval, sent tracking, groups/tags, templates, polls and greetings together. Retain the current circular library, acknowledgment/read behaviour and original management tools. SOP labels use the client’s actual tab context. |
| forms — Forms and request setup | Extend | Requests by sender; Form builder; Form library; Request rules; **Approve and complete (added to expose supplied SOP 4E)** | Keep existing custom pages, results, form creation/submissions and request setup. Add sender-based selection, form builder/library and routing rules. Add the missing Approve and complete tab so supplied SOP 4E is directly reachable. |
| calendars — Calendars | Extend | Single workspace / filters / cards | Offer role calendars and reminders connected to events and timetable, while retaining the existing personal calendar/event tools. |
| social — Social media | Add workflow | Post calendar; Photo consent check; Accounts and results; Rules | Introduce post calendar, photo-consent check, connected-account/results and posting rules, alongside the preserved image galleries. |
| training — Training | Add workflow | Modules by department; Progress report; Documents; Policies and duties; Ask how to do something | Introduce department modules, progress reports, documents, policies/duties and task-based how-to guidance, linked to employee records and driver training. |
| logs — Daily logs | Extend | Today's logs; Fill a log; Create a log; Review | Introduce Today’s logs, Fill a log, Create a log and Review with supplied SOP 6A–6D. Retain original resource planner/task/form tools. New log templates appear immediately in Today’s logs in the preview. |
| payroll — Timesheets and payroll | Extend | Pay run; Timesheets; Pay periods; Reports | Retain personal timesheet submission and original approval setup, approval and reporting. Add the proposed pay run, pay-period and payroll review organisation. |
| bulk-upload — Bulk upload | Extend | Single workspace / filters / cards | Retain bulk import capability and the original Excel messaging tools. Add the proposed column-matching, validation/error review and confirmation workflow. AI matching is illustrative, not an integrated service. |
| assistant — AI oversight | Add oversight; retain helper | Single workspace / filters / cards | Keep the original floating AI helper. Add the proposed cross-department workflow tracker, discrepancies by record type, owner assignment and resolution. No live AI service or automatic record synchronization is connected. |
| health — Health and safety | Add workflow | Incidents and injuries; Medication given; Drills; Emergency plans; Safety checks | Add incident/injury reporting, medication logs, drills, emergency plans and safety checks. Keep current student health alerts, health records and HPE tools. |
| daycare — Before and after day care | Add workflow | Today; Daily notes to parents; Enrolment and billing; Late pickup log | Add before/after-school sign-in/out, authorized pickup, staffing ratios, daily parent notes, enrolment/billing and late-pickup logs. |
| galleries — Photo galleries | Consolidate + extend | Galleries; New gallery; Rules | Retain the current teacher gallery and original create/display album tools. Add proposed gallery publishing and consent rules; social posting belongs in Social media and gallery. |
| library — Library and inventory | Extend | Books; Devices; Uniform stock; Supplies; Purchase orders; Catalogue and fines; Stores and receiving | Retain inventory stores, categories, vendors, items, POs, goods receiving, issue and reports, plus library borrowing/fines. Combine books, devices, uniform stock and supplies with purchase orders and stock alerts. |
| events — Events, field trips and facility booking | Extend | Events and trips; Trip checklist; Facility booking; Event passes | Retain events, custom engagement pages, planners, calendars and event-pass attendance. Add field-trip checklists, permissions, transport connections and facility booking. |
| reports — Reports hub | Consolidate | Single workspace / filters / cards | Retain all thirty-two original administration reports and the teacher report tools. Add a department report hub and proposed scheduling/export workflow. No new reporting backend is implied. |
| my-account — Notifications and my settings | Extend | Notifications; Alert preferences; My settings | Keep existing profile, password, preferences, signature, subjects, issued items and observations. Add notifications, delivery preferences and settings entry points. |
| help — Help and support | Add | Ask for help; Support requests; Guides; System status | Provide help requests, support-request tracking, guides and system-status views, linked to training and notifications. |
| homework — Homework and planner | Reorganise | Daily planner; Homework; Lesson plans; Resource approval; Reports | Move planner/homework/lesson planning/resource approval into Academics. Retain current resource creation/sharing and the original planner, approval and report tools. |
| tasks — Tasks | Consolidate | All tasks; Assign a task; Task report | Retain the current personal task list, creation, assignment, comments and completion. Add the proposed department-level tasks, assignment and task report. |
| support — Student services | Add | Support plans; Referrals; EAL and adaptations; Access rules | Add student support plans, referrals, EAL/adaptations and access rules. Keep existing health/observation data and its detailed tools. |
| alumni — Alumni | Extend | Alumni list; Message alumni; Report | Bring alumni records, messaging and reporting under Admissions and withdrawals; retain original alumni communication and reports. |
| emergency — Emergency alerts | Add | Send an alert; Roll call; Alert log; Rules | Add closure/cancellation/emergency alert composition, role authorization, roll call and alert log. Sending remains a sample interaction; no real message is sent. |
| sysadmin — Users, security and data | Extend | Users and sign-ins; Sign-in report; Audit log; Privacy and retention; Move from SchoolPad; Connected services | Group users/sign-ins, login reports, audit, privacy/retention, migration and connected services. Preserve existing role, security, session, custom-field and audit tools. |
| coverage — SchoolPad coverage check | Archive from navigation | Single workspace / filters / cards | The client’s SchoolPad coverage checklist is reference material, not a daily employee task. Keep it in the original reference and inventory; remove its shortcut from the operational sidebar. Its claimed live audit is not independently verified. |
| flows — Workflows and connections | Add reference view | Across departments; By screen; Connection table | Preserve cross-department flowcharts, per-screen flows and connection table for staff orientation. |
| appointments — Appointments and meetings | Expand | Parent-teacher meetings; Coordinator meetings; Teacher appointments; All bookings; Rules; Booking link and code; Change a booking; Print timetables; Other events | Keep current personal appointments and appointment setup/report tools. Add grade-specific PTMs, coordinator and teacher meetings, all bookings, booking links/codes, reschedule/cancel, printed timetables, other events and waiting lists. |
| sop — SOPs and flowcharts | Add staff reference | Single workspace / filters / cards | Keep the embedded workbook intact: 24 SOPs, six modules and all 20 reference-image occurrences. About this screen selects the active tab’s procedure; the full workbook remains available. |

## Source completeness repairs

The older admin foundation references `Configuration.dc.html` and `Import Centre.dc.html`, which are absent from the ZIP; its `Circulars.dc.html` is empty. The merge adds a shadcn configuration preview for custom fields, school settings, localization, audit history and sign-in preferences, and connects the empty import/circular entry points to the proposed workflows. These are repairs of source gaps, not recovered backend functionality. Configuration edits are stored only in this browser for demonstration.

The original organisation, campus and academic-year screens are also reachable inside the unified shell. Their eight configuration/organisation entry points were checked separately.

## Removals and replacements

- Remove the client’s alternate theme and duplicate navigation/header from the embedded workspaces.
- Replace the old catch-all More navigation with department placement; retain its actual tools.
- Remove SchoolPad coverage check from everyday navigation; preserve it as reference material.
- Keep prototype-only sitemap/state and mobile-demo screens in the source, outside normal employee navigation.
- Replace the client’s fragile About-tab mapping with a consistent About this screen button that retains the active sub-tab context.
- Do not treat an item’s absence from the client file as authorization to delete an existing feature, field or historical record. No real school data is present or deleted.

## Communication SOP mapping

| Screen / active sub-tab | SOP | Status / handling |
|---|---|---|
| Messages | 1A | Supplied procedure retained; 0 reference image(s) |
| Calls | 1B | Supplied procedure retained; 0 reference image(s) |
| New message | 1C | Supplied procedure retained; 0 reference image(s) |
| Compose | 2A | Supplied procedure retained; 1 reference image(s) |
| Waiting for approval | 2B | Draft to confirm — preserved from client; 0 reference image(s) |
| Sent and tracking | 2C | Draft to confirm — preserved from client; 0 reference image(s) |
| Groups and tags | 2D | Draft to confirm — preserved from client; 0 reference image(s) |
| Templates | 2E | Draft to confirm — preserved from client; 0 reference image(s) |
| Polls | 2F | Supplied procedure retained; 1 reference image(s) |
| Address and contact + transportation | 3A | Supplied procedure retained; 1 reference image(s) |
| Pickup and leave | 3B | Supplied procedure retained; 1 reference image(s) |
| Fee and uniform | 3C | Supplied procedure retained; 1 reference image(s) |
| Any other concern | 3D | Supplied procedure retained; 0 reference image(s) |
| Requests by sender | 4A | Supplied procedure retained; 2 reference image(s) |
| Form builder | 4B | Supplied procedure retained; 1 reference image(s) |
| Form library | 4C | Supplied procedure retained; 1 reference image(s) |
| Request rules | 4D | Supplied procedure retained; 0 reference image(s) |
| Approve and complete | 4E | Supplied procedure retained; dedicated tab added; request completion separated from approval; 4 reference image(s) |
| Visitor log | 5A | Supplied procedure retained; 0 reference image(s) |
| Add visitor | 5B | Supplied procedure retained; 1 reference image(s) |
| Today’s logs | 6A | Supplied procedure retained; 0 reference image(s) |
| Fill a log | 6B | Supplied procedure retained; 4 reference image(s) |
| Create a log | 6C | Supplied procedure retained; 1 reference image(s) |
| Review | 6D | Supplied procedure retained; 1 reference image(s) |

Address/contact and transportation filters both open 3A. Pickup/leave opens 3B; fees/uniform opens 3C; concerns opens 3D. The All requests filter offers a procedure chooser. “Schedule and approval” correctly opens 2B despite the workbook naming it “Waiting for approval.”

**Missing supplied SOPs:** Contact history; Greetings; Scheduled appointments; Gate passes; Parcels; Lost and found. These tabs show an explicit missing-procedure notice and the supplied screen-level guidance. Emergency alerts, appointments/meetings, and other departments have screen-level instructions/flows, but no dedicated procedure in the six-module Communication workbook. No approved SOP is invented for them.

**Draft SOPs:** 2B, 2C, 2D and 2E remain marked Draft to confirm. The workbook still contains references to older SchoolPad/“Menu Lookup” labels and screenshots; these are preserved as the client’s reference material. A final editorial review can reconcile those written navigation labels with the new department names.

## Detailed current-tool coverage

The following original administration tools are retained under their corresponding departments. This list prevents renamed or simplified client cards from silently replacing detailed current functionality.

### Former More tools

| Original tool | Merged department |
|---|---|
| Request Setup | Communication → Requests / Forms → More tools |
| Apply For A New Request | Communication → Requests / Forms → More tools |
| Approve Request(s) | Communication → Requests / Forms → More tools |
| Mark Request As Completed | Communication → Requests / Forms → More tools |
| Request Report | Communication → Requests / Forms → More tools |
| Manage Stores | Operations → Library and inventory → More tools |
| Manage Categories | Operations → Library and inventory → More tools |
| Manage Vendors | Operations → Library and inventory → More tools |
| Add Item(s) | Operations → Library and inventory → More tools |
| Add PO | Operations → Library and inventory → More tools |
| Receive Items/GRN | Operations → Library and inventory → More tools |
| Issue Item | Operations → Library and inventory → More tools |
| Item Report | Operations → Library and inventory → More tools |
| Issue Report | Operations → Library and inventory → More tools |
| Track Visitor(s) | Communication → Visitors and outsiders → More tools |
| Visitor Book | Communication → Visitors and outsiders → More tools |
| Visitor(s) Report | Communication → Visitors and outsiders → More tools |
| Apply Leave | Human resources / Operations → Tasks → More tools |
| Shift Master | Human resources / Operations → Tasks → More tools |
| Take Attendance Employee | Human resources / Operations → Tasks → More tools |
| Manage Task | Human resources / Operations → Tasks → More tools |
| Task Report | Human resources / Operations → Tasks → More tools |
| Timesheet Approval Setup | Human resources → Timesheets & payroll → More tools |
| Timesheet Submission | Human resources → Timesheets & payroll → More tools |
| Approve Timesheet Submission | Human resources → Timesheets & payroll → More tools |
| Timesheet Report | Human resources → Timesheets & payroll → More tools |
### Fee tools

| Original tool | Merged department |
|---|---|
| Create Fee Cycles | Accounts → Fees & accounts → More tools |
| Create Fee Heads | Accounts → Fees & accounts → More tools |
| Assign Fee Head Values | Accounts → Fees & accounts → More tools |
| Fee Reminder Setup | Accounts → Fees & accounts → More tools |
| Manage Ledgers | Accounts → Fees & accounts → More tools |
| Collect Fees | Accounts → Fees & accounts → More tools |
| Collect Fee (Bulk) | Accounts → Fees & accounts → More tools |
| Print Student Receipt | Accounts → Fees & accounts → More tools |
| Cancelled Receipts | Accounts → Fees & accounts → More tools |
| Adhoc Payments | Accounts → Fees & accounts → More tools |
| Apply Concession | Accounts → Fees & accounts → More tools |
| Apply Concession New | Accounts → Fees & accounts → More tools |
| Remove Concessions | Accounts → Fees & accounts → More tools |
| Apply Fine | Accounts → Fees & accounts → More tools |
| Fee Waiver | Accounts → Fees & accounts → More tools |
| Daily Adhoc Report | Accounts → Fees & accounts → More tools |
| Adhoc Payments Report | Accounts → Fees & accounts → More tools |
| Security Refund Register | Accounts → Fees & accounts → More tools |
| Security Refund Report | Accounts → Fees & accounts → More tools |
### Communication tools

| Original tool | Merged department |
|---|---|
| Parent Communication | Communication → relevant screen → More tools |
| Teacher Communication | Communication → relevant screen → More tools |
| Message Inbox | Communication → relevant screen → More tools |
| Send SMS(xls) | Communication → relevant screen → More tools |
| Send Email(xls) | Communication → relevant screen → More tools |
| Alumni Communication | Admissions and withdrawals → Alumni → More tools |
| Manage Email Templates | Communication → relevant screen → More tools |
| Manage Resources | Academics → Homework and planner → More tools |
| Manage Circulars | Communication → relevant screen → More tools |
| Manage Planner | Academics → Homework and planner → More tools |
| View Circulars | Communication → relevant screen → More tools |
| View Planners | Academics → Homework and planner → More tools |
| View Resources | Academics → Homework and planner → More tools |
| Resource Planner | Academics → Homework and planner → More tools |
| Resource Planner Report | Academics → Homework and planner → More tools |
| Resource Approval Setup | Academics → Homework and planner → More tools |
| Approve Resources | Academics → Homework and planner → More tools |
| Fix Appointment | Communication → relevant screen → More tools |
| Event Pass Attendance | Operations → Events / Academics → Calendars → More tools |
| My Calendar | Operations → Events / Academics → Calendars → More tools |
| My Appointment | Communication → relevant screen → More tools |
| Manage Custom Pages | Communication → relevant screen → More tools |
| Manage Polls | Communication → relevant screen → More tools |
| View Custom Pages | Communication → relevant screen → More tools |
| Custom Pages Results | Communication → relevant screen → More tools |
| Manage Greetings | Communication → relevant screen → More tools |
| Create Image Gallery | Social media and gallery → More tools |
| Image Gallery Display | Social media and gallery → More tools |
| Form Submission | Communication → relevant screen → More tools |
| Create Form | Communication → relevant screen → More tools |
### Administration reports

| Original tool | Merged department |
|---|---|
| Student List Report | AI and reports → Reports hub → More tools |
| Employee List Report | AI and reports → Reports hub → More tools |
| Student Absent Report | AI and reports → Reports hub → More tools |
| Poll Report | AI and reports → Reports hub → More tools |
| Message Inbox Report | AI and reports → Reports hub → More tools |
| Employee Leave Report | AI and reports → Reports hub → More tools |
| Fee Due Report | AI and reports → Reports hub → More tools |
| Daily Fee Collection | AI and reports → Reports hub → More tools |
| Transport Report | AI and reports → Reports hub → More tools |
| Appointment Report | AI and reports → Reports hub → More tools |
| Employee Attendance Report | AI and reports → Reports hub → More tools |
| Student Attendance Register | AI and reports → Reports hub → More tools |
| Communication Report | AI and reports → Reports hub → More tools |
| Marks Analysis Report | AI and reports → Reports hub → More tools |
| Pre-Admission Report | AI and reports → Reports hub → More tools |
| Marks Report | AI and reports → Reports hub → More tools |
| Fee Concession Report | AI and reports → Reports hub → More tools |
| Fee Defaulter Report | AI and reports → Reports hub → More tools |
| Lesson Plan Report | AI and reports → Reports hub → More tools |
| Observation Report | AI and reports → Reports hub → More tools |
| Marks Status Report | AI and reports → Reports hub → More tools |
| Additional Details Report | AI and reports → Reports hub → More tools |
| Resource Submission Report | AI and reports → Reports hub → More tools |
| Login Report | AI and reports → Reports hub → More tools |
| Transport Attendance Report | AI and reports → Reports hub → More tools |
| Student Leave Report | AI and reports → Reports hub → More tools |
| Student Withdrawal Register | AI and reports → Reports hub → More tools |
| Student Attendance Analysis | AI and reports → Reports hub → More tools |
| Student Gate Pass Report | AI and reports → Reports hub → More tools |
| Alumni Report | AI and reports → Reports hub → More tools |
| Profile Change Request Report | AI and reports → Reports hub → More tools |
| Teacher Substitution Report | AI and reports → Reports hub → More tools |

## Behavioural verification

- 52 active client routes checked: 44 operational/reference screens plus eight transport aliases. Every route rendered a heading and About this screen entry point. The archived coverage screen remains in the source.
- 24 sidebar-accessible original teaching/personal screens opened successfully; no JavaScript exceptions in that route sweep. The old navigation hubs, redirect and prototype demonstration routes remain in source.
- 178 original administration routes smoke-checked for route selection and non-empty content. The curriculum route was rechecked after its imported component finished loading.
- All 24 supplied SOP mappings checked, including every request category, draft procedures and missing-SOP fallbacks.
- A new log appeared under Today’s logs. A request was approved and then separately marked complete.
- Desktop and 390px mobile checks found no horizontal page overflow on Communication, records, transport, appointments and fees. SOP dialog size and scrolling were visually inspected on mobile.
- Original parent portal loaded after correcting its absolute asset paths for a portable package.
- Local core libraries/fonts/icons are served from the package. Existing sample photos/integrations may still have their original external dependencies.

## Final side-by-side check

The untouched original and merged Today screens were inspected side by side at 1440 × 1000. Home content, spacing, typography, colours and card layouts match; the intentional differences are the department sidebar, portal label and review role. Original inline styles in the teacher, administration and organisation shells are unchanged. All 427 files compared against the supplied ZIP and the supplied client HTML remain unchanged.

The final pass repaired three gaps: the parent-request button now opens a validated form and creates a queue item; all 178 retained administration routes are searchable; and section URLs, reload and browser Back now stay synchronized across teaching, client, administration and organisation screens. Approval remains separate from completion. Cancelling the new-request form clears its fields.

The final route sweep opened 52 client routes and 24 original teaching screens with no missing headings, horizontal overflow or JavaScript exceptions. Focused checks passed for request creation → approval → completion, mobile request layout, refresh in all four screen types, browser Back and internal administration navigation. Source scripts and screen content are retained, apart from the routing adaptations required by the shared shell. These checks verify the prototype; they do not imply live-service integration or exhaustive testing of every sample control.

## Prototype limits and implementation handoff

This deliverable merges the designs and preserves the supplied prototype behaviours. It does not implement a server, production authentication, durable school records, message delivery, live GPS, payments, payroll, external calendars, AI inference, or a shared database. The original teaching/admin samples and the client’s samples remain independent data sets; the proposed cross-department connections are visible workflows, not live record synchronization. Role switching is for design review, not a security boundary.

A production implementation should use one student/family/employee identity model, server-enforced role and field permissions, audit events, draft/approval/completion states, notification delivery with retries, consent checks, and the school’s confirmed SOPs. These are implementation dependencies, not reasons to discard or hide the proposed features.

## Files and review instructions

- Open the local preview: `http://127.0.0.1:4173/merged/index.html`.
- In the downloadable package, run `START.command` on macOS or `python3 start_preview.py`; use the browser URL it prints. Serve the folder rather than double-clicking a `.dc.html` file.
- Start on Today. Open Communication, choose a tab, then use About this screen. Use Preview as role to inspect access variants; Administrator exposes the complete review scope.
- Use More tools in this section or Search features (⌘K / Ctrl+K) for retained detailed tools.
- Rebuild from the untouched source inputs with `python3 scripts/build_merge.py`.
- The source inventories, browser verification outputs and review screenshots are included alongside this report.
