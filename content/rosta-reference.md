# Rosta — product reference for blog articles

Rosta is the HR and payroll platform built by Blazonshots LTD. It runs at
https://www.blazonshotsltd.com (sign-up: https://www.blazonshotsltd.com/signup,
pricing: https://www.blazonshotsltd.com/pricing). On blazonshots.com its product
page is `site/rosta.html`.

**Rule for every Rosta article:** describe only what is in this file. Screen
and section names below are taken from the live app's own labels; use them
exactly. If an article needs a detail that is not here (a specific button
position, a mobile screen, an integration not listed), describe the step in
general terms or leave it out. Never invent features, prices, customer
names, testimonials or results. Prices change: when quoting them, say
"at the time of writing" and link to the pricing page. Last refreshed from the
app source and pricing page: 27 Nov 2026.

## Who it is for
- Business owners and HR teams in Nigeria running payroll, whether they use
  spreadsheets today or are switching from another payroll system.
- Payroll bureaus and HR firms that run payroll for several client companies
  under their own brand.
- Businesses across Africa: Rosta runs payroll in **48 African countries**,
  each in its own currency with its own income tax and statutory
  contributions. One account can hold several companies (e.g. one per country).
- **How the rules work (say this accurately):** Nigeria has a dedicated engine
  whose 2026 PAYE rules were signed off by a chartered accountant. Every other
  country uses Rosta's researched starting rules, published as **not reviewed
  by a local accountant** — the payroll screens say so — and each company can
  adjust bands, credits, allowances and every contribution under
  Payroll → Settings → Tax and contribution rules; every change is in the
  audit log. Always tell non-Nigerian readers to have a local accountant
  confirm settings before the first live pay run. Never call non-Nigerian
  rules "signed off", "certified" or "guaranteed compliant".
- Remittance deadlines outside Nigeria are set from each country's rules
  (income tax and contributions by the due day in the month after salaries
  are paid; changeable if the authority differs).

### Countries, contributions, payouts and rule confidence
(From Rosta's docs/countries.md. "Confidence": high = checked against 2026
sources; medium = known rules, small items may have moved; low = a template
to check with a local accountant. Do not quote Rosta's band amounts for any
country — verify current rates from that country's official tax authority.)

| Country | Currency | Tax | Method | Contributions | Payouts | Confidence |
|---|---|---|---|---|---|---|
| Nigeria | NGN | PAYE | Cumulative | Pension 8%/10%, NHF 2.5%, NSITF 1%, ITF 1% | Paystack, Flutterwave | Signed off |
| Ghana | GHS | PAYE | Monthly | SSNIT_EE, SSNIT_ER | Paystack, Flutterwave | high |
| Kenya | KES | PAYE | Monthly | NSSF_EE, NSSF_ER, SHIF, AHL_EE, AHL_ER, NITA | Paystack, Flutterwave | high |
| South Africa | ZAR | PAYE | Annualised | UIF_EE, UIF_ER, SDL | Paystack | high |
| Egypt | EGP | Salary tax | Annualised | SI_EE, SI_ER, MARTYRS | Bank file | medium |
| Morocco | MAD | IR | Annualised | CNSS_EE, AMO_EE, CNSS_ER, AF_ER, AMO_ER, TFP | Bank file | medium |
| Algeria | DZD | IRG | Annualised | CNAS_EE, CNAS_ER | Bank file | low |
| Tunisia | TND | IRPP | Annualised | CNSS_EE, CNSS_ER, TFP, FOPROLOS | Bank file | low |
| Côte d'Ivoire | XOF | ITS | Monthly | CNPS_EE, CNPS_ER, PF_ER, AT_ER, CMU_EE, CMU_ER, ITS_ER, FDFP | Bank file | low |
| Senegal | XOF | IR | Annualised | IPRES_EE, IPRES_ER, CSS_PF, CSS_AT, CFCE | Bank file | low |
| Cameroon | XAF | IRPP | Annualised | CNPS_EE, CNPS_ER, PF_ER, AT_ER, CFC_EE, CFC_ER, FNE, RAV, TDL | Bank file | low |
| Uganda | UGX | PAYE | Monthly | NSSF_EE, NSSF_ER | Flutterwave | high |
| Tanzania | TZS | PAYE | Monthly | NSSF_EE, NSSF_ER, SDL, WCF | Flutterwave | high |
| Rwanda | RWF | PAYE | Monthly | RSSB_EE, RSSB_ER, MAT_EE, MAT_ER, OH_ER, CBHI | Flutterwave | medium |
| Ethiopia | ETB | Employment income tax | Monthly | PEN_EE, PEN_ER | Bank file | medium |
| Zambia | ZMW | PAYE | Monthly | NAPSA_EE, NAPSA_ER, NHIMA_EE, NHIMA_ER, SDL | Bank file | medium |
| Zimbabwe | USD | PAYE | Monthly | NSSA_EE, NSSA_ER, ZIMDEF | Bank file | low |
| Malawi | MWK | PAYE | Monthly | PEN_EE, PEN_ER | Bank file | low |
| Mozambique | MZN | IRPS | Annualised | INSS_EE, INSS_ER | Bank file | low |
| Angola | AOA | IRT | Monthly | INSS_EE, INSS_ER | Bank file | low |
| Botswana | BWP | PAYE | Annualised | None | Bank file | medium |
| Namibia | NAD | PAYE | Annualised | SSC_EE, SSC_ER, VET | Bank file | medium |
| Lesotho | LSL | PAYE | Monthly | None | Bank file | low |
| Eswatini | SZL | PAYE | Annualised | ENPF_EE, ENPF_ER | Bank file | low |
| Mauritius | MUR | PAYE | Annualised | CSG_EE, CSG_ER, NSF_EE, NSF_ER, HRDC | Bank file | low |
| Seychelles | SCR | Income tax | Monthly | SPF_EE, SPF_ER | Bank file | low |
| Madagascar | MGA | IRSA | Monthly | CNAPS_EE, CNAPS_ER, OSTIE_EE, OSTIE_ER | Bank file | low |
| Benin | XOF | ITS | Monthly | CNSS_EE, CNSS_ER, AT_ER, VPS | Bank file | low |
| Burkina Faso | XOF | IUTS | Monthly | CNSS_EE, CNSS_ER, TPA | Bank file | low |
| Mali | XOF | ITS | Annualised | INPS_EE, AMO_EE, INPS_ER, AMO_ER, CF, TFP | Bank file | low |
| Niger | XOF | IUTS | Annualised | CNSS_EE, CNSS_ER, TA | Bank file | low |
| Togo | XOF | IRPP | Annualised | CNSS_EE, CNSS_ER | Bank file | low |
| Guinea | GNF | RTS | Monthly | CNSS_EE, CNSS_ER, VF, TA | Bank file | low |
| Guinea-Bissau | XOF | IPR | Monthly | INSS_EE, INSS_ER | Bank file | low |
| Sierra Leone | SLE | PAYE | Monthly | NASSIT_EE, NASSIT_ER | Bank file | low |
| Liberia | LRD | Income tax | Annualised | NASSCORP_EE, NASSCORP_ER | Bank file | low |
| Gambia | GMD | PAYE | Annualised | SSHFC_EE, SSHFC_ER | Bank file | low |
| Cabo Verde | CVE | IRPS | Annualised | INPS_EE, INPS_ER | Bank file | low |
| Mauritania | MRU | ITS | Monthly | CNSS_EE, CNSS_ER, CNAM_EE, CNAM_ER | Bank file | low |
| Gabon | XAF | IRPP | Annualised | CNSS_EE, CNSS_ER, CNAMGS_EE, CNAMGS_ER | Bank file | low |
| Congo | XAF | IRPP | Annualised | CNSS_EE, CNSS_ER, PF_ER, AT_ER, TUS | Bank file | low |
| DR Congo | CDF | IPR | Monthly | CNSS_EE, CNSS_ER, INPP, ONEM | Bank file | low |
| Chad | XAF | IRPP | Annualised | CNPS_EE, CNPS_ER | Bank file | low |
| Equatorial Guinea | XAF | IRPF | Annualised | INSESO_EE, INSESO_ER | Bank file | low |
| São Tomé and Príncipe | STN | IRS | Monthly | INSS_EE, INSS_ER | Bank file | low |
| Burundi | BIF | IPR | Monthly | INSS_EE, INSS_ER, AT_ER | Bank file | low |
| Comoros | KMF | IGR | Annualised | None | Bank file | low |
| Djibouti | DJF | ITS | Monthly | CNSS_EE, CNSS_ER | Bank file | low |

## Plans (Nigeria, naira, before 7.5% VAT, at time of writing)
- The pricing page has a selector for 48 African countries; quote only the
  Nigerian naira prices below and send other readers to the pricing page.
- **No free trial at the time of writing.** A new account pays for its first
  month when it signs up: the owner chooses a plan and roughly how many staff
  they'll pay, and pays through Paystack (card, bank transfer or USSD). That
  payment covers 30 days. After that, billing is per active employee per month
  (anyone in an approved pay run that month, or who signed in that month), with
  invoices on the 1st for the previous month. Never write "free trial" or
  "no card needed" about Rosta.
- **Essentials** ₦1,700/employee/month (min ₦17,000): People, Payroll,
  Remittances, Leave, Attendance, Reports, plus the staff app.
- **Professional** ₦2,300 (min ₦23,000): adds Loans and benefits, Expenses and
  requests, Recruitment, Performance, Documents, own domain.
- **Enterprise** ₦2,900 (min ₦29,000): adds Assets, API access, webhooks,
  report builder.
- **Volume discount on the monthly plans** (applied automatically on every
  invoice, graduated like tax bands so a bill never jumps): the first 500
  active employees are full price; employees 501 to 1,000 are 5% off; 1,001 to
  1,500 10% off; 1,501 to 2,000 15% off; 2,001 to 2,500 20% off; every employee
  above 2,500 25% off. Example: 2,000 active employees on Essentials pay
  ₦3,145,000 a month instead of ₦3,400,000.
- **Recruitment with AI add-on** ₦15,000 a month, for plans without Recruitment
  (Essentials): any number of job posts, AI CV screening and AI job descriptions.
- **AI (at the time of writing):** free AI comes with every plan and every
  white-label licence, up to 25 AI actions a day for each company: the AI check
  on pay runs on every plan (Essentials included), and AI CV screening and AI
  job descriptions wherever Recruitment is included (Professional, Enterprise,
  licences, or Essentials with the Recruitment add-on). **AI Plus** is an optional add-on at ₦25,000 a month on any
  monthly plan (₦300,000 a year on a licence): up to 300 AI actions a day, a
  backup AI service when the main one is busy, and **payroll autopilot**. With
  autopilot on, on the day of the month the company chooses, Rosta creates that
  month's regular pay run with everyone employed, brings in the month's changes,
  calculates it, checks it with AI and sends it to the approvers (or tells the
  payroll officers what needs fixing first). It never approves a pay run or pays
  anyone. Autopilot is switched on in Payroll → Settings; AI Plus is added from
  Settings → Billing.
- **White-label licences** (the main offer for HR firms, payroll bureaus,
  accountants and larger companies): a one-time fee, instead of a monthly one,
  for Rosta customised to the buyer's taste under their own name, logo,
  colours, sign-in page, email sender name and domain, with no "Powered by
  Rosta" and every feature. No monthly or per-employee fees. Rosta hosts, runs
  and maintains it. They can use it for their own staff and serve as many
  client companies as they like at their own prices. They do NOT get the source
  code and can't copy, resell or run the platform anywhere else: never write
  that the buyer gets the code, owns Rosta or gets exclusivity.
  - **Standard licence** ₦2,000,000 one-off, or 8 monthly instalments of
    ₦250,000 with no interest. Hosting from year two from ₦600,000 a year,
    priced by size band (below).
  - **Custom licence** from ₦4,800,000 (8 × ₦600,000): Standard plus up to 30
    working days of custom features (integrations, approval flows, reports,
    modules, a branded mobile app under the buyer's own store accounts); extra
    days ₦100,000 each. Hosting from year two from ₦900,000 a year, by size band.
  - Live after the first instalment (or once a payment in full is in). Set-up
    under their brand and data move included; the first year of hosting and
    maintenance is included whatever the size (servers, database, backups,
    email, security and tax-rule updates). Prices before VAT.
  - No staff limit on either licence. From year two, hosting is priced by size
    band: the staff on the platform (everyone not marked as left, across all
    its companies and clients) when each year is invoiced, worked out
    automatically. Standard: up to 100 staff ₦600,000 a year; 101 to 250
    ₦1,200,000; 251 to 500 ₦2,000,000; 501 to 1,000 ₦3,500,000; each further
    1,000 staff (or part) adds ₦2,500,000. Custom: ₦900,000; ₦1,800,000;
    ₦3,000,000; ₦5,250,000; each further 1,000 adds ₦3,750,000.
  - AI: free AI is included in every licence (daily limit). AI Plus is optional
    at ₦300,000 a year (before VAT), paid on the licence and renewed yearly
    until switched off.
  - Rosta can be customised to a buyer's internal infrastructure (connected to
    their bank, ERP or accounting software, set up around their approval flows,
    pay elements and reports); that build work is the Custom licence's working
    days. API keys and signed webhooks come with every licence.
  - **Founding offer** (at the time of writing): the first 5 Standard licences paid
    get 5 working days of custom work free (worth ₦500,000 at the ₦100,000 day
    rate), used within 12 months of go-live. The white-label page shows how many
    places are left; once they're gone the offer ends. Never state a number left.
  - **Rent to own:** what a business pays on a monthly plan in its first 12 months
    (before VAT) counts towards a Standard licence if it upgrades, from
    Settings → Billing ("Own Rosta instead"). The credit only reduces the licence
    fee; it is never paid out or refunded and doesn't apply to hosting.
  - Other countries: the naira price × the country's price factor, shown on
    https://www.blazonshotsltd.com/white-label for each country.
  - The monthly own-platform and reseller plans are no longer offered (existing
    subscribers keep theirs).
- Nigeria's 2026 PAYE calculation was signed off by a chartered accountant.

## Getting started
- Create an account at /signup with a **work email** (an address on the
  company's own domain). Gmail, Yahoo, Outlook and other personal email
  addresses are not accepted for new accounts.
- After confirming the email and setting a password, the owner sees "One step
  left: activate <company name>": choose a plan, enter roughly how many staff,
  and pay the first month. Rosta then opens on **Move your staff into Rosta**
  (People → Import) with a "Run your first payroll" button when the import is done.
- The dashboard shows "Finish setting up" with setup steps to get the workspace ready.
- Help: notable features have a small "i" icon that explains them (hover on a
  computer, tap on a phone). Help & support (in the account menu) has a message
  form to the Rosta team and WhatsApp on 0812 131 8795.
- Settings → Companies: each company gets its own staff, payroll and roles.
- Settings → Users: "Invite a user" — they get an email link to set a password.
- Settings → Branding: logo and colours shown on the sign-in page, app, emails
  and documents. Settings → Domains: staff sign in at your own address; the
  secure certificate is set up automatically (plans with own domain).
- Settings → Security: sign-in and payment protections, "Download all your
  data", and "Rosta support access" (Rosta staff can only see company data
  after starting a logged support session with a reason).
- Two-factor sign-in is available under Security for each user.
- Settings → Audit: an audit log of changes.

## People (employee records)
- People → Add employee (personal details, employment), or **Move your staff
  into Rosta** (People → Import): upload the staff list or payroll sheet exactly
  as it is — your own Excel (.xlsx) or CSV, or an export from another payroll
  tool. Rosta finds the header row and the right sheet, works out what each
  column is (names, staff ID, email, phone, job, department, branch, grade,
  start date, state, TIN, PFA, RSA PIN, bank, account number, pay), splits full
  names, reads dates in any common format, fixes account numbers Excel cut the
  leading zero off, and recognises bank nicknames such as "GTB". It brings in
  salaries (gross pay, or basic plus allowances added up; monthly or yearly —
  it shows an example to confirm), creates missing departments, branches and
  grades, and takes the company's salary split from the file's basic, housing
  and transport columns. Tax, pension and net pay columns are ignored because
  Rosta works them out. Nothing in the file blocks the import: rows with no name
  or already in Rosta are left out, and anything unreadable is left blank and
  listed to fill in later. You can check and change how each column was read.
  Old .xls files must be saved as .xlsx first; PDF payslips can't be imported.
  People → Export.
- People → Structure: departments, branches and grades.
- Employee record: personal details, next of kin and emergency contact,
  status, pay, documents.
- People → Change requests: staff ask to update their own details; approving
  applies the change; bank detail changes notify the employee.
- People → Onboarding: checklists for new starters and leavers, with tasks
  shared between HR, IT, finance, the line manager and the employee; a
  "Probation ending" list (people whose probation ends within 45 days or has
  ended).
- People → Exits: record a leaver (resignation, termination, other); their
  last day goes on their record so the final regular pay run pays salary up to
  the last working day; notice and exit interview.
- People → Cases: confidential HR cases; HR can issue a query that the
  employee can reply to in writing online.

## Payroll
- Payroll → Salary structures: how gross pay splits into basic, housing,
  transport and other allowances; the split decides NHF and pension.
- Payroll → Pay elements: the building blocks of a payslip; standard elements
  keep their pension/NHF treatment; add your own (meal allowance, uniform
  deduction, company car as benefit in kind).
- Payroll → Settings: pay day of the month (last day used in short months);
  PAYE method (cumulative or annualised); pro-rate part months by calendar
  days or working days; flag pay changes above a % (runs ask for a reason
  when net pay moves more than this); employer pension rate (at least 10%
  under the Pension Reform Act); "Who sees pay" (hide salaries from HR);
  approving pay runs (a second person must approve — whoever prepared or
  submitted cannot approve; self-approval can be allowed and is marked).
- Payroll → Opening balances: when switching mid-year, paste one line per
  person — employee number, taxable pay to date, PAYE to date, pension to
  date, NHF to date — from the previous payroll.
- Payroll → Tax reliefs: employees declare rent and other reliefs with proof;
  approved reliefs reduce PAYE from the next pay run; rent relief needs proof
  of payment.
- **AI payroll check:** on a calculated pay run, "Check this run" gives a
  plain-English review before approval (for example a big change in someone's
  net pay with no reason given). Rosta works out every figure itself; the AI only
  explains them and never sees bank details or tax IDs.
- Payroll → Calculator: net pay from gross, or the gross needed for a target
  net, using the company's structures and settings — useful for job offers.
- **Pay runs** (Payroll → Pay runs). Each month: create the run, add one-off
  payments, calculate, submit for approval, then pay and send payslips.
  Stages shown: Draft → Calculated → Submitted → Approved → Paid → Closed.
  One-off payments can be added in bulk by pasting employee number, element
  code, amount and an optional note. "Add people" ticks who is paid in the run.
- Payroll → Payouts: pay staff straight from the company's own Paystack or
  Flutterwave balance, with checks that each salary account belongs to the
  right person (name check).
- Payslips: staff see every payslip under My payslips and can download them;
  payslips can be emailed.

## Remittances
- Remittances lists everything approved pay runs owe to tax, pension and other
  agencies, with due dates and the receipt for every payment; record a payment
  (bank transfer, Remita, agency portal, cheque, other); change a due date if
  the agency gave a different one.
- Deadlines Rosta uses (Nigeria): PAYE to the State Internal Revenue Service by
  the 10th of the month after salaries are paid; pension to the Pension Fund
  Administrator within 7 working days of paying salaries; NHF to the Federal
  Mortgage Bank of Nigeria within one month; NSITF by the 15th of the month
  after; ITF 1% of the year's payroll by 1 April of the following year.
- Reminders: notification and email before each due date, the day after it is
  missed, and a week later.
- For bureaus: Clients → calendar shows overdue remittances first, then pay
  days and remittance deadlines across all clients for the next 60 days.

## Leave
- Leave → Types, Balances (days left after approved and waiting leave; adjust
  a balance for time off in lieu, days bought back or corrections, recorded
  with your name), Calendar, Holidays (public holidays and company days off,
  skipped when leave is counted in working days), Settings (who approves
  leave, how leave affects pay). "Leave for someone" requests on someone's
  behalf or records leave already agreed.

## Attendance
- Attendance → Clock-ins (every clock-in/out with its source; staff can't edit
  their own; HR adds missed ones with a reason, logged; import from a device),
  Register (each person's month from clock-ins, schedules, leave and holidays),
  Schedules (working hours decide who is expected, who is late, what counts
  as overtime), Timesheets, Settings (how clocking in works, including from
  the mobile app, and overtime treatment).

## Approvals and self-service
- Approvals: one inbox for leave, attendance, loans, expense claims and other
  requests; you never see your own requests there.
- Staff self-service ("Me"): My details, My payslips, My leave, My attendance,
  My loans, My benefits, My expenses, My requests, My documents (tasks and
  policies to read and confirm), My performance (reviews, goals, improvement
  plan). Announcements and notifications.

## Loans and benefits (Professional and up)
- Salary advances (no interest, at most one month's pay, repaid over at least
  three months under the Labour Act) and staff loans; repayments are taken in
  pay runs automatically; if one-third of wages is already taken by other
  voluntary deductions, less is taken that month and the rest carries on.
  Loan rules set limits for self-service requests.
- Benefits: health insurance, group life and other plans — who is covered,
  cost, renewal dates.

## Expenses and requests (Professional and up)
- Expense claims with categories, limits, approval and payback rules;
  receipts required unless below an amount you set.
- Request forms: design forms for anything staff ask for (letters, equipment,
  ID cards, training); each request goes through Approvals.

## Recruitment (Professional and up)
- Jobs, applications, candidates and talent pool, interviews, offers, a
  careers page, approvals and privacy settings. Add candidates from referrals,
  agencies or CVs received elsewhere.
- **AI in recruitment** (live from 27 Nov 2026): on an application, "Review
  with AI" reads the CV (PDF or Word .docx), cover note and answers against the
  job and gives a match score (80+ strong, 55–79 possible, under 55 weak), which
  key requirements are met, strengths, gaps, things to verify and interview
  questions. On a job, "Review applicants with AI" reviews applicants in batches
  and sorts the best matches first. On the job form, "Write it with AI" drafts the
  job description from the title, type, location and a few notes. The AI is told
  to ignore name, age, gender and background; its output is a suggestion and
  people make the decision. Do not claim it is perfect or replaces interviews.

## Performance (Professional and up)
- Review cycles (launching creates reviews and tells reviewers), company and
  department goals that staff link their goals to, competency library,
  one-to-ones with shared notes, improvement plans.

## Documents (Professional and up)
- Company policies staff read and acknowledge (you see who hasn't); letter
  templates with fields; issued letters numbered on your letterhead and
  unchangeable once issued; expiring documents list with reminders 30 days
  and 7 days before and on the day.

## Assets (Enterprise and licences)
- Add an asset, give it to someone, history and details.

## Reports and developers
- Reports (e.g. people by department); report builder on Enterprise and up.
- Settings → Developers: API keys for accounting/ERP/HR portals and signed
  webhooks (Enterprise, and every licence).

## Bureaus and HR firms (white-label licence)
- Clients → New client company: its own employees, pay runs, policies and
  statutory registrations; run everything for them or invite their admin.
  Clients → staff and calendar across clients.

## Mobile
- Staff self-service (payslips, leave, attendance, requests) is included on
  all plans and works in the browser. Rosta's own mobile apps are not yet in
  the app stores at the time of writing — do not tell readers to download
  them from a store; say mobile apps are coming. Branded apps for white-label
  customers are published under the customer's own store account.
