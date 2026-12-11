from pathlib import Path
import hashlib, html, json, re

ROOT=Path(__file__).resolve().parent.parent
inv=json.loads((ROOT/'reference/client-inventory.json').read_text())
routes=json.loads((ROOT/'reference/client-routes-sops.json').read_text())
admin=json.loads((ROOT/'reference/current-admin-inventory.json').read_text())
out=ROOT/'deliverables';out.mkdir(exist_ok=True)

# Findings are based on the supplied source files, not a live SchoolPad audit.
notes={
'home':('Retain + supplement','The existing Today design and both dashboard variants remain. The proposed configurable, role-specific dashboard is available as Role overview; it does not replace the existing home screen.'),
'students':('Consolidate','Preserve the current searchable student directory, detailed record, custody, health, guardian, transport, fees, academic, policy, education-department and pre-admission information. Add the proposed cross-department record entry point. Sample students in the two files are separate illustrative records.'),
'employees':('Consolidate + extend','Expose the twelve-part employee record alongside the existing staff editor and personal profile. Connect documents and expiry alerts, duties, payroll, training, HR, requests, appointments, issued items and tasks.'),
'attendance':('Extend','Keep the original interactive class register, bulk marking, overwrite confirmation and attendance reports. Add the office reconciliation view, bus/late/early/leave connections and monthly reporting workflow.'),
'curriculum':('Consolidate','Retain the existing My Curriculum, Lesson Planning, Teach, Students & Groups and Library tools. Also retain the coordinator course builder, outcome/stage/evidence workflow and administration views. Add the proposed department overview and connections.'),
'academics':('Reorganise','Bring class administration, report cards, observations/PTM, promotion, houses/roll numbers, certificates and observation setup together. Keep current class tools, bulk observations, subject credits and HPE.'),
'timetable':('Extend','Retain teacher/class timetables and setup. Add employee schedules, coordinator duties, substitutes, period labels and whole-school printing within one department.'),
'planning':('Extend','Add the proposed session-planning view for section capacities, student placement and teacher allocation; retain current class, section and teacher-subject mapping editors.'),
'admissions':('Extend','Retain admission entry and student creation. Add enquiries, configurable stages, follow-up ownership, assessments/documents, offers, withdrawal tracking, procedures, policies and reports.'),
'hr':('Extend','Retain staff management, leave, attendance, timesheet and document tools. Add a hiring pipeline, hiring forms, interviews/offers, volunteers and substitute pool.'),
'setup':('Reorganise','Group sessions, departments, designations, roles, staff, classes, subjects, configurations, taxes, lists, approvals and setup checklist. Preserve the original organisation/campus, custom-field, localization and detailed setup tools.'),
'requests':('Extend + separate lifecycle','Create a consolidated category queue for address/contact, pickup/leave, transport, fees/uniform and concerns. Preserve original apply, approve, complete and reporting tools. Approval and completion are separate preview states; SOP 4E is available.'),
'inbox':('Extend','Combine Messages, Calls, New message and Contact history. Keep the original class inbox and detailed outreach/Excel SMS/email tools. Add student-linked communications, callback/follow-up guidance and relevant SOP 1A–1C.'),
'fees':('Extend','Retain the nineteen detailed fee tools: cycles, heads, values, reminders, ledgers, collection, bulk collection, receipts, concessions, fines, waivers and reports. Add family accounts, adjustments/refunds, staff accounts, expenses and budget.'),
'buses':('Expand','Retain current route, stop, fee and attendance/report tools. Add operational overview/map, stop ordering, rider attendance, GPS/radios, fleet, drivers, repairs/logs, transportation forms, expiry/safety alerts and driver training. Eight sidebar shortcuts open the correct tab in this workspace.'),
'front-desk':('Extend','Retain Track Visitor, visitor book and reports. Add visitor log/sign-in/pass, scheduled appointments, parcels, gate passes and lost/found. Attach supplied SOP 5A–5B; missing sub-tab SOPs remain explicitly identified.'),
'maintenance':('Add operational workflow','Introduce repair/work-order, keys, vendor assignment and completion/cost workflow, linked to visitor, library, health and accounts records.'),
'exams':('Reorganise + extend','Keep marks entry, assessment/test setup, credits, report-card setup/printing, HPE, optional subjects and publishing. Add the proposed schedule, accommodations, coordinator review and change-history organisation.'),
'broadcast':('Consolidate + extend','Bring composing, scheduling/approval, sent tracking, groups/tags, templates, polls and greetings together. Retain the current circular library, acknowledgment/read behaviour and original management tools. SOP labels use the client’s actual tab context.'),
'forms':('Extend','Keep existing custom pages, results, form creation/submissions and request setup. Add sender-based selection, form builder/library and routing rules. Add the missing Approve and complete tab so supplied SOP 4E is directly reachable.'),
'calendars':('Extend','Offer role calendars and reminders connected to events and timetable, while retaining the existing personal calendar/event tools.'),
'social':('Add workflow','Introduce post calendar, photo-consent check, connected-account/results and posting rules, alongside the preserved image galleries.'),
'training':('Add workflow','Introduce department modules, progress reports, documents, policies/duties and task-based how-to guidance, linked to employee records and driver training.'),
'logs':('Extend','Introduce Today’s logs, Fill a log, Create a log and Review with supplied SOP 6A–6D. Retain original resource planner/task/form tools. New log templates appear immediately in Today’s logs in the preview.'),
'payroll':('Extend','Retain personal timesheet submission and original approval setup, approval and reporting. Add the proposed pay run, pay-period and payroll review organisation.'),
'bulk-upload':('Extend','Retain bulk import capability and the original Excel messaging tools. Add the proposed column-matching, validation/error review and confirmation workflow. AI matching is illustrative, not an integrated service.'),
'assistant':('Add oversight; retain helper','Keep the original floating AI helper. Add the proposed cross-department workflow tracker, discrepancies by record type, owner assignment and resolution. No live AI service or automatic record synchronization is connected.'),
'health':('Add workflow','Add incident/injury reporting, medication logs, drills, emergency plans and safety checks. Keep current student health alerts, health records and HPE tools.'),
'daycare':('Add workflow','Add before/after-school sign-in/out, authorized pickup, staffing ratios, daily parent notes, enrolment/billing and late-pickup logs.'),
'galleries':('Consolidate + extend','Retain the current teacher gallery and original create/display album tools. Add proposed gallery publishing and consent rules; social posting belongs in Social media and gallery.'),
'library':('Extend','Retain inventory stores, categories, vendors, items, POs, goods receiving, issue and reports, plus library borrowing/fines. Combine books, devices, uniform stock and supplies with purchase orders and stock alerts.'),
'events':('Extend','Retain events, custom engagement pages, planners, calendars and event-pass attendance. Add field-trip checklists, permissions, transport connections and facility booking.'),
'reports':('Consolidate','Retain all thirty-two original administration reports and the teacher report tools. Add a department report hub and proposed scheduling/export workflow. No new reporting backend is implied.'),
'my-account':('Extend','Keep existing profile, password, preferences, signature, subjects, issued items and observations. Add notifications, delivery preferences and settings entry points.'),
'help':('Add','Provide help requests, support-request tracking, guides and system-status views, linked to training and notifications.'),
'homework':('Reorganise','Move planner/homework/lesson planning/resource approval into Academics. Retain current resource creation/sharing and the original planner, approval and report tools.'),
'tasks':('Consolidate','Retain the current personal task list, creation, assignment, comments and completion. Add the proposed department-level tasks, assignment and task report.'),
'support':('Add','Add student support plans, referrals, EAL/adaptations and access rules. Keep existing health/observation data and its detailed tools.'),
'alumni':('Extend','Bring alumni records, messaging and reporting under Admissions and withdrawals; retain original alumni communication and reports.'),
'emergency':('Add','Add closure/cancellation/emergency alert composition, role authorization, roll call and alert log. Sending remains a sample interaction; no real message is sent.'),
'sysadmin':('Extend','Group users/sign-ins, login reports, audit, privacy/retention, migration and connected services. Preserve existing role, security, session, custom-field and audit tools.'),
'coverage':('Archive from navigation','The client’s SchoolPad coverage checklist is reference material, not a daily employee task. Keep it in the original reference and inventory; remove its shortcut from the operational sidebar. Its claimed live audit is not independently verified.'),
'flows':('Add reference view','Preserve cross-department flowcharts, per-screen flows and connection table for staff orientation.'),
'appointments':('Expand','Keep current personal appointments and appointment setup/report tools. Add grade-specific PTMs, coordinator and teacher meetings, all bookings, booking links/codes, reschedule/cancel, printed timetables, other events and waiting lists.'),
'sop':('Add staff reference','Keep the embedded workbook intact: 24 SOPs, six modules and all 20 reference-image occurrences. About this screen selects the active tab’s procedure; the full workbook remains available.')
}
lines=['# Dasmesh School — UI and UX merge comparison','',
'Prepared from the two supplied files on 11 December 2026. This is a source-based comparison and an interactive design prototype, not a deployed school-management backend.','',
'## Result','',
'The merged portal keeps the existing Dasmesh Green shadcn visual system and the existing Today/home-screen markup, and uses the client’s department-based information architecture. Detailed tools from the current version remain accessible in their relevant departments through **More tools in this section**, the sidebar, or **Search features**. The parent portal is retained as a separate role portal.','',
'## Inputs and authority','',
'- **Current visual/functional source:** `school_management_software-main.zip`; 23 top-level HTML files plus the parent application, shadcn tokens, icons, assets and scripts. The deployed default in its `vercel.json` is `Teacher Portal v2.dc.html`.','- **Client UX source:** `Dasmesh School App with SOPs (single file) (1).html`; 45 rendered views, 196 existing top-level tab labels, eight additional transport aliases, and an embedded SOP workbook.','- The user’s instruction controls the merge: retain the current UI and home design; use the HTML for UX and requirements. Instructions inside the SOPs are staff-facing reference content, not authorization for the agent to send messages, change school records, or access outside accounts.','- Prior exports and alternate versions in the ZIP are preserved. They are not counted as separate new feature requests merely because the same screen appears in more than one snapshot.','',
'## Visual design retained','',
'| Element | Merged treatment |','|---|---|',
'| Theme | Existing shadcn/ui new-york-v4, neutral base, Dasmesh Green |','| Primary | `#054431`; white text on primary actions |','| Canvas / cards / text | `#F2F4F5` / white / `#111827` |','| Borders / secondary text | `#E3E6EA` / `#6B7280` |','| Typography | Original Geist and Geist Mono, using fonts bundled in the ZIP |','| Shell | Original white sidebar, DS mark, header/search, year switcher, account menu and floating assistant |','| Home | Original greeting, attendance/marks/messages cards, class schedule, tasks, updates and both dashboard variants retained |','| New workflows | Restyled into the existing inputs, buttons, card radii, borders and tab treatment |','| SOP screenshots | Preserved as reference material; they are not used as the new UI design |','',
'The client’s navy rail, orange accent, Sora/Figtree typography and alternate app chrome are not adopted.','',
'## Navigation and structural changes','',
'| Current location / pattern | Merged destination |','|---|---|',
'| Today and My Timeline | Home; existing design preserved |','| Flat teacher shortcuts and More | Collapsible department groups; original tasks are redistributed |','| Communication hub + scattered messages/circulars/custom pages | Communication: Messages and calls, Emergency alerts, Circulars/polls/groups, Requests, Forms/setup, Visitors, Appointments, Daily logs, SOPs |','| My appointments / Fix Appointment | Communication scheduling workspace, plus My appointments under My work |','| Resources and planners under Communication | Academics: Homework and planner / Resources |','| Image Gallery and new social posting | Social media and gallery |','| Student admission and withdrawal tools | Admissions and withdrawals, with student records retained |','| Staff / leave / timesheets | Human resources; personal leave/timesheet entry points retained |','| Setup scattered across admin pages | Basic setup, with detailed original tools retained |','| Fees and fee reports | Accounts |','| Timetable, marks, observations, houses and HPE | Academics, with original teacher tools retained |','| Transport setup/reporting | Transportation with eight shortcuts into the same workspace |','| Inventory, visitors, tasks in More | Inventory/tasks under Operations; visitors under Communication |','| Reports and AI helper | AI and reports; original floating helper retained |','',
'## Screen-by-screen additions, changes and retention','',
'Each row lists all top-level tabs found in the client file. Sub-forms, field definitions, nested record sections and original event handlers are retained in the implementation rather than re-created from a short summary. The detailed source inventory is supplied separately.','',
'| Screen | Decision | Proposed tabs / structure | Merge details |','|---|---|---|---|']
for v in inv['views']:
    decision,detail=notes[v['id']]
    tabs='; '.join(v['tabs']) or 'Single workspace / filters / cards'
    if v['id']=='forms':tabs+='; **Approve and complete (added to expose supplied SOP 4E)**'
    title=v['id']+' — '+v.get('title','')
    lines.append('| '+ ' | '.join(x.replace('|',' / ').replace('\n',' ') for x in [title,decision,tabs,detail])+' |')
lines+=['','## Removals and replacements','',
'- Remove the client’s alternate theme and duplicate navigation/header from the embedded workspaces.','- Replace the old catch-all More navigation with department placement; retain its actual tools.','- Remove SchoolPad coverage check from everyday navigation; preserve it as reference material.','- Keep prototype-only sitemap/state and mobile-demo screens in the source, outside normal employee navigation.','- Replace the client’s fragile About-tab mapping with a consistent About this screen button that retains the active sub-tab context.','- Do not treat an item’s absence from the client file as authorization to delete an existing feature, field or historical record. No real school data is present or deleted.','',
'## Communication SOP mapping','',
'| Screen / active sub-tab | SOP | Status / handling |','|---|---|---|']
for sop in routes['sops']:
    if not sop['id'].startswith('sop-'):continue
    code=sop['id'][4:].upper();title=sop['title'];status='Draft to confirm — preserved from client' if 'Draft to confirm' in title else 'Supplied procedure retained'
    if code=='4E':status+='; dedicated tab added; request completion separated from approval'
    lines.append(f'| {title.replace(" Draft to confirm","")} | {code} | {status}; {sop["images"]} reference image(s) |')
lines+=['',
'Address/contact and transportation filters both open 3A. Pickup/leave opens 3B; fees/uniform opens 3C; concerns opens 3D. The All requests filter offers a procedure chooser. “Schedule and approval” correctly opens 2B despite the workbook naming it “Waiting for approval.”','',
'**Missing supplied SOPs:** Contact history; Greetings; Scheduled appointments; Gate passes; Parcels; Lost and found. These tabs show an explicit missing-procedure notice and the supplied screen-level guidance. Emergency alerts, appointments/meetings, and other departments have screen-level instructions/flows, but no dedicated procedure in the six-module Communication workbook. No approved SOP is invented for them.','',
'**Draft SOPs:** 2B, 2C, 2D and 2E remain marked Draft to confirm. The workbook still contains references to older SchoolPad/“Menu Lookup” labels and screenshots; these are preserved as the client’s reference material. A final editorial review can reconcile those written navigation labels with the new department names.','',
'## Detailed current-tool coverage','',
'The following original administration tools are retained under their corresponding departments. This list prevents renamed or simplified client cards from silently replacing detailed current functionality.','']
for family,rows in admin.items():
    title={'MORE':'Former More tools','FEES':'Fee tools','COMM':'Communication tools','REP':'Administration reports'}[family]
    lines+=['### '+title,'','| Original tool | Merged department |','|---|---|']
    for r in rows:
        if family=='FEES':dest='Accounts → Fees & accounts'
        elif family=='REP':dest='AI and reports → Reports hub'
        elif family=='MORE':dest={'Online Request(s)':'Communication → Requests / Forms','Inventory':'Operations → Library and inventory','Visitor Tracking':'Communication → Visitors and outsiders','Staff':'Human resources / Operations → Tasks','Timesheet':'Human resources → Timesheets & payroll'}.get(r[4],r[4])
        else:dest=('Academics → Homework and planner' if r[0] in ['cm08','cm10','cm12','cm13','cm14','cm15','cm16','cm17'] else 'Admissions and withdrawals → Alumni' if r[0]=='cm06' else 'Social media and gallery' if r[0] in ['cm27','cm28'] else 'Operations → Events / Academics → Calendars' if r[0] in ['cm19','cm20'] else 'Communication → relevant screen')
        lines.append(f'| {r[1]} | {dest} → More tools |')
lines+=['','## Behavioural verification','',
'- 52 active client routes checked: 44 operational/reference screens plus eight transport aliases. Every route rendered a heading and About this screen entry point. The archived coverage screen remains in the source.','- 24 sidebar-accessible original teaching/personal screens opened successfully; no JavaScript exceptions in that route sweep. The old navigation hubs, redirect and prototype demonstration routes remain in source.','- 178 original administration routes smoke-checked for route selection and non-empty content. The curriculum route was rechecked after its imported component finished loading.','- All 24 supplied SOP mappings checked, including every request category, draft procedures and missing-SOP fallbacks.','- A new log appeared under Today’s logs. A request was approved and then separately marked complete.','- Desktop and 390px mobile checks found no horizontal page overflow on Communication, records, transport, appointments and fees. SOP dialog size and scrolling were visually inspected on mobile.','- Original parent portal loaded after correcting its absolute asset paths for a portable package.','- Local core libraries/fonts/icons are served from the package. Existing sample photos/integrations may still have their original external dependencies.','',
'## Prototype limits and implementation handoff','',
'This deliverable merges the designs and preserves the supplied prototype behaviours. It does not implement a server, production authentication, durable school records, message delivery, live GPS, payments, payroll, external calendars, AI inference, or a shared database. The original teaching/admin samples and the client’s samples remain independent data sets; the proposed cross-department connections are visible workflows, not live record synchronization. Role switching is for design review, not a security boundary.','',
'A production implementation should use one student/family/employee identity model, server-enforced role and field permissions, audit events, draft/approval/completion states, notification delivery with retries, consent checks, and the school’s confirmed SOPs. These are implementation dependencies, not reasons to discard or hide the proposed features.','',
'## Files and review instructions','',
'- Open the local preview: `http://127.0.0.1:4173/merged/index.html`.','- In the downloadable package, run `START.command` on macOS or `python3 start_preview.py`; use the browser URL it prints. Serve the folder rather than double-clicking a `.dc.html` file.','- Start on Today. Open Communication, choose a tab, then use About this screen. Use Preview as role to inspect access variants; Administrator exposes the complete review scope.','- Use More tools in this section or Search features (⌘K / Ctrl+K) for retained detailed tools.','- Rebuild from the untouched source inputs with `python3 scripts/build_merge.py`.','- The source inventories, browser verification outputs and review screenshots are included alongside this report.','']
insert_at=lines.index('## Removals and replacements')
lines[insert_at:insert_at]=['## Source completeness repairs','',
'The older admin foundation references `Configuration.dc.html` and `Import Centre.dc.html`, which are absent from the ZIP; its `Circulars.dc.html` is empty. The merge adds a shadcn configuration preview for custom fields, school settings, localization, audit history and sign-in preferences, and connects the empty import/circular entry points to the proposed workflows. These are repairs of source gaps, not recovered backend functionality. Configuration edits are stored only in this browser for demonstration.','',
'The original organisation, campus and academic-year screens are also reachable inside the unified shell. Their eight configuration/organisation entry points were checked separately.','']
report='\n'.join(lines)
final_review=['## Final side-by-side check','',
'The untouched original and merged Today screens were inspected side by side at 1440 × 1000. Home content, spacing, typography, colours and card layouts match; the intentional differences are the department sidebar, portal label and review role. Original inline styles in the teacher, administration and organisation shells are unchanged. All 427 files compared against the supplied ZIP and the supplied client HTML remain unchanged.','',
'The final pass repaired three gaps: the parent-request button now opens a validated form and creates a queue item; all 178 retained administration routes are searchable; and section URLs, reload and browser Back now stay synchronized across teaching, client, administration and organisation screens. Approval remains separate from completion. Cancelling the new-request form clears its fields.','',
'The final route sweep opened 52 client routes and 24 original teaching screens with no missing headings, horizontal overflow or JavaScript exceptions. Focused checks passed for request creation → approval → completion, mobile request layout, refresh in all four screen types, browser Back and internal administration navigation. Source scripts and screen content are retained, apart from the routing adaptations required by the shared shell. These checks verify the prototype; they do not imply live-service integration or exhaustive testing of every sample control.','']
at=lines.index('## Prototype limits and implementation handoff');lines[at:at]=final_review
report='\n'.join(lines)
(out/'COMPARISON.md').write_text(report)
# A readable standalone report; no new document-authoring dependencies required.
blocks=[];in_table=False;in_list=False
for line in lines:
    if line.startswith('|'):
        if re.match(r'^\|[-| ]+\|$',line):continue
        if not in_table:blocks.append('<div class="table-wrap"><table>');in_table=True;row_tag='th'
        else:row_tag='td'
        blocks.append('<tr>'+''.join(f'<{row_tag}>'+html.escape(c.strip())+f'</{row_tag}>' for c in line.strip('|').split('|'))+'</tr>');continue
    if in_table:blocks.append('</table></div>');in_table=False
    if line.startswith('- '):
        if not in_list:blocks.append('<ul>');in_list=True
        blocks.append('<li>'+html.escape(line[2:])+'</li>');continue
    if in_list:blocks.append('</ul>');in_list=False
    if line.startswith('#'):
        level=len(line)-len(line.lstrip('#'));blocks.append(f'<h{level}>'+html.escape(line[level:].strip())+f'</h{level}>')
    elif line:blocks.append('<p>'+html.escape(line)+'</p>')
body='\n'.join(blocks)
body=re.sub(r'\*\*(.*?)\*\*',r'<strong>\1</strong>',body)
body=re.sub(r'`(.*?)`',r'<code>\1</code>',body)
body=body.replace('<h2>Final side-by-side check</h2>', '<h2>Final side-by-side check</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px"><figure style="margin:0"><figcaption>Original ZIP — Today</figcaption><a href="final-original-home.png"><img src="final-original-home.png" alt="Original home screen" style="width:100%;border:1px solid #E3E6EA;border-radius:8px"></a></figure><figure style="margin:0"><figcaption>Merged — same UI, revised navigation</figcaption><a href="final-merged-home.png"><img src="final-merged-home.png" alt="Merged home screen with revised sidebar" style="width:100%;border:1px solid #E3E6EA;border-radius:8px"></a></figure></div>')
(out/'COMPARISON.html').write_text('''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Dasmesh — UI and UX comparison</title><style>body{margin:0;background:#F2F4F5;color:#111827;font:14px/1.65 system-ui,sans-serif}main{max-width:1320px;margin:40px auto;padding:36px;background:white;border:1px solid #E3E6EA;border-radius:14px}h1{font-size:32px;color:#054431;letter-spacing:-.03em}h2{margin-top:44px;font-size:24px;letter-spacing:-.02em}h3{font-size:18px;margin-top:28px}th{text-align:left;background:#f4f5f7;font-weight:600}td,th{padding:12px;border-bottom:1px solid #e3e6ea;vertical-align:top}table{width:100%;border-collapse:collapse;font-size:13px}.table-wrap{overflow:auto;border:1px solid #e3e6ea;border-radius:10px;margin:16px 0}td:first-child{min-width:140px;font-weight:500}code{background:#f4f5f7;border-radius:4px;padding:2px 4px;font-size:12px}a{color:#054431}.launch{display:inline-block;padding:8px 14px;background:#054431;color:#fff;border-radius:8px;text-decoration:none}@media(max-width:640px){main{padding:16px;margin:12px}h1{font-size:26px}table{min-width:720px}}@media print{main{border:0;margin:0;padding:0}h2{break-after:avoid}.table-wrap{overflow:visible}tr{break-inside:avoid}}</style></head><body><main><a class="launch" href="../merged/index.html">Open merged prototype</a>'''+body+'</main></body></html>')
print('Wrote comparison: 45 screen decisions, 107 existing tools, 24 SOPs.')
