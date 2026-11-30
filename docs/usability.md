# Mobile LTMS Prototype: Applicable Usability Heuristics

The proposal’s wireframes guide the task sequence rather than dictate the visual layout.
The prototype is not an official LTO service and makes no real bookings or submissions.

## Applied Heuristics

- **Visibility of System Status:** The renewal flow shows the current step, completed steps, total steps, and next step. Exam progress and results are explicit. Appointment changes display local-save feedback.
- **Match Between System and the Real World:** Task names use licensing terminology, document names, branch names, and familiar appointment actions. “Schedule” replaces the less specific “Visits.”
- **User Control and Freedom:** Back, edit, cancel, draft restoration, exam retries, appointment deletion confirmation, and an in-screen undo support recovery.
- **Consistency and Standards:** The same seal and wordmark appear on sign-in and in the portal. Shared controls, Title Case labels, stable navigation, and consistent status language reduce relearning.
- **Error Prevention:** Review precedes confirmation. Document restrictions, required answers, future-date validation, and duplicate appointment checks prevent common mistakes.
- **Recognition Rather Than Recall:** Visible requirement checklists, saved draft controls, document names, and appointment summaries keep important information available.
- **Aesthetic and Minimalist Design:** The mobile flow prioritizes requirements and actions over promotional banners. Single-column content and generous touch targets reduce visual noise.
- **Help Users Recognize, Diagnose, and Recover From Errors:** Field-specific renewal errors and plain-language appointment messages explain corrective actions. Exam results include the correct answers and explanations.
- **Help and Documentation:** Contextual renewal guidance explains preparation and accredited medical certificates. The help view and official portal link offer further direction.

## Contrast and Accessibility Decisions

- Dark navy headings and dark slate descriptions sit on white or pale backgrounds.
- The sign-in banner uses white text on solid navy, without text over imagery.
- Input boundaries are darker, with explicit high-contrast text and placeholders.
- Input text is 16px in shared fields to improve mobile readability.
- Selected navigation has an icon, label, background, and border—not color alone.
- Shared buttons have a 52px minimum height and visible keyboard focus rings.
- The official seal has alternative text and a visible fallback if it fails to load.

These are implementation decisions, not a claim of a completed accessibility audit.

## Logo Source

Official LTMS portal asset:
https://portal.lto.gov.ph/i/com/dermalog/dl_a_lto_common/pics/lto_logo.png

Saved locally as `public/assets/lto-logo.png`. The seal is not applied to the
downloadable certificate, which is titled “Certificate of Practice Completion.”
