# DevShelf development plan

Prepared before implementation.

## 1. Architecture
A static single-page library uses fragment routes so deep links work below a GitHub Pages project path. The browser owns reading preferences, progress, saved references and working drafts. Untrusted examples execute in sandboxed frames. A separately runnable Node service serves the same frontend and mediates optional GitHub operations.

## 2. Sitemap
- Dashboard with resume, reference indexes, and practice editor
- Learning Roadmap → 13 stages → ordered lessons, exercises and project challenges
- Bookmarks → saved articles
- HTML Library, CSS Library, JavaScript Library → searchable topic and alphabetical lists → individual articles with levels, live labs, related reading and bookmarks
- Component Library and Website Templates → gallery → source, structure, inspector and recreation workspace
- Code Playground → files, editing, preview, console, device controls and export
- My Projects → drafts, GitHub connection, repositories, branches, files, changes, commits and restoration
- CSS Inspector → example or working project → selected node, styles and box model
- Color Tools → harmonies, conversions, contrast, saved palettes
- Font Library → adjustable specimens and manual syntax
- Cheat Sheets → eight printable references
- Programming Dictionary → bilingual terms and practical examples
- Git & GitHub → version control and publishing articles
- Shortcut Trainer → Windows and macOS drills
- Settings → language, appearance, explanation and editor preferences
- Global search → every section and indexed learning entry

## 3. Technology
Use HTML5, modern CSS and vanilla JavaScript. Ship editor, icon, diff and ZIP dependencies locally with licenses. Use Node 22+ built-ins for development and the optional GitHub backend. No AI service or code generator.

## 4. Files
- dist/index.html, styles and assets for static deployment
- dist/js for routing, views, state, sandbox, editor, tools and projects
- dist/content for bilingual article records, samples and curriculum
- dist/vendor for distributable browser dependencies
- server for GitHub authorization, repository operations and static service
- scripts and tests for vendor preparation, coverage reporting and verification
- README.md and COVERAGE.md for handoff

## 5. Content
Use stable IDs and paired English and Simplified Chinese text. Keep source code language-independent. Provide shared renderers for quick syntax, deeper instruction and annotated tokens. Track coverage by requested subject and distinguish short entries from walkthroughs.

## 6. GitHub
Keep the library fully usable without authentication. Use a GitHub App with repository selection and contents permissions. Exchange authorization codes on the server, validate state, bind HTTP-only sessions, restrict writes to the same origin and allow only known operations. Compare remote revisions before writes and require confirmation of replacements and deletions. Preserve local working copies. Static hosts offer local work and ZIP export, with remote synchronization available on the configured server.

## 7. Layout
Persistent toolbar with search, language, theme and account. Collapsible grouped navigation, a central reading or coding surface, contextual contents rail, and a lower console. Use compact controls, visible focus, high contrast, dark and light palettes, mobile navigation and adjustable preview panels.

## 8. Phases
1. Build shell, routing, visual system, preferences and translation support.
2. Populate HTML, CSS and JavaScript references and explanation levels.
3. Add multi-file editing, sandboxed execution and responsive preview.
4. Implement components, templates, inspection and blank recreation mode.
5. Connect local projects and GitHub service.
6. Complete roadmap, search and learning tools.
7. Expand content, check coverage, test, document and package.

## 9. Validation
Check data completeness, bilingual pairs, route targets, example syntax, project export, safe handling of secrets, conflict rejection and static hosting. Exercise representative journeys in a browser, including switching language mid-edit, keyboard search, manual CSS changes and persistence. Verify GitHub behavior against a local fixture without modifying a real account. Document any live integration or device testing that needs external access.
