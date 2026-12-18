# JAIN Hubli public-site review

This pass uses [Hallmark](https://github.com/Nutlope/hallmark) at commit `04977e1` to review the 11 public routes. The intended readers are prospective BBA students and their families. The homepage prioritises programme details and the admissions enquiry.

| Finding | Change |
| --- | --- |
| The homepage led with a management-career slogan over a darkened banner. | The BBA sits in the heading alongside an existing photograph from the Prarambh BBA freshers’ event. |
| Decorative glows, tracked capitals and repeated section labels made unrelated pages look alike. | Public pages use plainer labels, simpler headers and the existing JAIN Blue palette. |
| Career figures implied a measured mentoring rate. Sample testimonials looked like attributed quotes. | The public site removes the old seed claims and sample quotes. Staff can publish placement information and real testimonials through the existing CMS. |
| Fallback records exposed staff publishing instructions. | Missing documents and figures use public-facing availability labels. |
| The homepage promoted a past admissions cycle. | The 2025–26 notice is archived and the hero only displays an explicitly pinned notice. |
| Scroll reveals could hide content when scripts were disabled. | The content remains visible with scripting off or reduced motion requested. |

## Repeat the check

Keep the Hallmark checkout beside the project, and run `npm ci` and `npm run dev` in the JAIN checkout. Start the checker in a separate terminal. Hallmark’s render check uses Chrome and `puppeteer-core`. Install that dependency outside the JAIN checkout and set `HALLMARK_PUPPETEER` to its package directory if Hallmark cannot find it. Set `CHROME_PATH` if needed.

```powershell
$routes = '/', '/about', '/bba', '/admissions', '/campus-life', '/faculty', '/placements', '/contact', '/mandatory-disclosure', '/committees', '/grievance'
$siteUrls = foreach ($route in $routes) { '--url'; "http://localhost:3000$route" }
node ../hallmark/skills/hallmark/scripts/sloplint.mjs src/app/globals.css --genre editorial --render @siteUrls
```

Before publishing, the college still needs to confirm any existing CMS copy and supply the current admissions dates, approval documents and official placement results. The visual review does not establish AICTE compliance.
