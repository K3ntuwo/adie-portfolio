# ADIE Portfolio

## Project overview

ADIE Portfolio is a professional personal freelancing portfolio for potential clients, businesses, entrepreneurs, and individuals. Its objective is to showcase verified skills and projects and generate freelance inquiries. The current app is a client-rendered React single page built with Vite. It uses a dark violet visual identity and native section anchors.

## Technology stack

The installed stack includes React and React DOM, JavaScript and JSX, Vite with the React plugin, Tailwind CSS with the Vite integration, Framer Motion, Lucide React, and React Router DOM. The entry point uses React Router DOM for the `BrowserRouter` wrapper. React Icons is also an installed direct dependency. npm manages scripts and dependencies, Git manages version control, and GitHub hosts the repository. Future technology choices require explicit approval.

## Repository structure

| Path | Current role |
|---|---|
| `src/main.jsx` | Mounts React with Strict Mode and BrowserRouter. Imports the global stylesheet. |
| `src/App.jsx` | Contains the portfolio sections, navigation, mobile menu state, showcase content, and footer. |
| `src/index.css` | Imports Tailwind and Poppins and defines global styles, layout helpers, and visual effects. |
| `src/assets/` | Contains the profile photo imported by the app. |
| `index.html` | Defines page metadata, the React mount element, and the Vite entry script. |
| `vite.config.js` | Configures the React and Tailwind Vite plugins. |
| `package.json` | Defines dependencies and the `dev`, `build`, and `preview` scripts. |
| `package-lock.json` | Records the locked npm dependency tree. |
| `dist/` | Contains tracked generated production files. |
| `AGENTS.md` | Defines project engineering and milestone procedures. |

## Development workflow

ChatGPT is the project planner, senior technical auditor, and UI/UX adviser. Codex performs terminal-based implementation and verification. The user approves scope, implementation decisions, and Git checkpoints.

1. Read applicable repository instructions.
2. Verify the repository, branch, checkpoint, and worktree state.
3. Inspect the relevant existing files and behavior.
4. Follow the explicitly approved milestone scope.
5. Make the smallest changes needed to deliver it.
6. Run the verification appropriate to the milestone.
7. Review the resulting diff.
8. Report findings and verification evidence.
9. Stop and wait for auditor approval before proceeding to the next milestone.

## Scope control

Get explicit authorization before editing outside the milestone, installing or upgrading dependencies, changing architecture or the stack, changing the visual identity, creating or deleting unrelated files, modifying Git or deployment configuration, committing or pushing, or performing external account actions. Stay within this repository and project. Do not use sudo or modify system security settings. Request narrowly scoped, one-time permission when sufficient.

## Code quality

Write readable code with consistent naming, correct imports and paths, and minimal necessary changes. Reuse existing logic and extract components where justified. Separate content and presentation when approved. Preserve working features. Avoid needless abstraction, fabricated placeholder implementations, and unrelated refactoring. Report tests as executed only when they actually ran.

## UI and UX

Preserve the dark violet identity unless the user approves a redesign. Use responsive layouts, consistent spacing, clear hierarchy, readable typography, accessible contrast, functional calls to action, intuitive navigation, subtle animation, and professional project presentation. Verify usability at narrow mobile widths and keep visual changes tied to the approved scope.

## Accessibility

Use WCAG 2.2 AA as a design and testing target. Check semantic HTML, logical headings, accessible names, keyboard operation, visible focus, mobile menu state and control relationships, focus management, reduced motion, text contrast, image alt text, and screen-reader usability. Claim conformance only after sufficient evaluation.

## Testing and verification

Use the existing npm scripts and tools. Run only the checks authorized for the milestone.

```sh
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
npm run build -- --outDir "$BUILD_DIR"
npm run preview -- --outDir "$BUILD_DIR" --host 127.0.0.1 --port 4173 --strictPort
```

Set `BUILD_DIR` to a newly created, empty, dedicated temporary directory when tracked output must be preserved. Verify its resolved path is outside the repository before building. Preview that same directory. An unqualified production build that can overwrite tracked `dist/` requires explicit approval.

For app implementation, verify relevant development startup, an isolated production build, browser rendering, affected interactions, responsive layout, accessibility regressions, and the browser console. Review the Git diff. Keep servers on loopback and browser sandboxing enabled. Use existing testing tools first. Verify the server’s identity before stopping only the process started for the milestone, then confirm the port is free.

## Responsive testing matrix

Use these representative CSS viewports for relevant changes.

| Width × height |
|---|
| 320 × 568 |
| 375 × 667 |
| 390 × 844 |
| 768 × 1024 |
| 1024 × 768 |
| 1280 × 800 |
| 1440 × 1000 |
| 1920 × 1080 |

Check document overflow, internal clipping, content reachability, and interactive behavior. Report automated geometry measurements and actual visual inspection as distinct forms of evidence.

## Content integrity

The confirmed public email is `cabrerakenadrian106@gmail.com`. Keep displayed contact details and link destinations consistent. Use verified project information and identify concepts, demos, and incomplete work. Do not fabricate testimonials, paid client experience, project completion, deployment or repository URLs, performance statistics, certifications, or proficiency ratings.

## Git and repository integrity

Inspect Git status, the active branch, and both staged and unstaged changes before implementation. Preserve unrelated user changes. Follow the latest approved checkpoint. When a commit is authorized, use a meaningful message. Do not automatically commit or push, force-push, perform destructive Git operations, or change lockfiles silently.

The ignore rules cover `node_modules/`, `dist/`, `.env`, and `.env.local`. Existing `dist/` files are tracked despite the ignore rule. Preserve them until the deployment strategy is verified and changes are explicitly approved.

## Security and dependencies

Keep credentials and secrets out of source and artifacts. Avoid unauthorized external services and unnecessary paid dependencies. Dependency changes and `npm audit fix` require approval. Keep security reviews scoped, use minimum necessary escalation, and bind dev and preview servers to loopback. The Vite advisory noted at baseline remains an unresolved dependency-review item. The baseline established no security incident.

## R1.7 baseline defect snapshot

This table records the original R1.7 findings and severities. Use later approved audit evidence to determine current status. Email correctness has the highest business priority.

| ID | Severity | Baseline finding |
|---|---|---|
| R17-01 | HIGH | Incorrect email references |
| R17-02 | HIGH | Direct fragment navigation failures |
| R17-03 | HIGH | Keyboard navigation inconsistencies |
| R17-04 | MEDIUM | Missing mobile menu accessibility behavior |
| R17-05 | LOW | Mobile menu state persists across desktop resizing |
| R17-06 | MEDIUM | Contact clipping at 320 px |
| R17-07 | MEDIUM | Hero profile card and statistics clipping at 320–390 px |
| R17-08 | MEDIUM | Placeholder project content and misleading arrows |
| R17-09 | MEDIUM | Unnamed down-arrow link |
| R17-10 | LOW | Missing skip navigation link |
| R17-11 | MEDIUM | Footer contrast approximately 2.60:1 |
| R17-12 | MEDIUM | Reduced-motion preference ignored |
| R17-13 | LOW | Missing favicon |

## Milestone roadmap

Implementation details and milestone scope require explicit approval.

| Milestone | Direction |
|---|---|
| R0 | Initial repository audit |
| R1 | Local setup and baseline verification |
| R2 | Critical functionality and credibility corrections |
| R3 | Application architecture and maintainability |
| R4 | Professional branding and content refinement |
| R5 | Freelance services, process, and conversion |
| R6 | Verified project showcase |
| R7 | UI/UX, responsiveness, and accessibility |
| R8 | SEO, performance, security review, and documentation |
| R9 | Final testing and deployment |

## Reporting

Include the milestone and objective, repository baseline, files created or modified, implementation summary, commands executed, test results, defects addressed, remaining issues, Git status and diff summary, risks and limitations, and final verdict.

- **PASS** — Required scope and verification are complete. For an audit, PASS means coverage was completed and findings documented. Individual application features may still have defects.
- **CONDITIONAL PASS** — The result is usable within stated limits, with specific work or verification outstanding.
- **BLOCKED** — A concrete issue prevents safe completion or reliable verification.
