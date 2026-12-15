# Frontend Code Review Assessment: Support Desk Widget

**Duration:** 60 minutes (35 min review, 15 min fixes, 10 min discussion)
**Format:** Read-only code review, then a short walk-through with your interviewer
**Stack:** React 18, React Router, TypeScript, HTML, CSS

---

## The scenario

Support Desk is a customer support widget. Partner portals embed it so their staff can view tickets, read comments, sign in, and (for admins) assign tickets to themselves.

A developer on the team has written the code in `code-under-review/`. It is due to be merged to `develop` and released next sprint. You are the reviewer. Review it the way you would review a colleague's pull request before merge.

Reading the code is enough. Running it is optional: see `code-under-review/README.md` for `npm install` and `npm run dev`.

## What is included

```
code-under-review/
└── src/
    ├── main.tsx                    Entry point (mounts the app)
    ├── App.tsx                     Routing and embed-mode session handling
    ├── api/client.ts               Fetch wrapper and API calls
    ├── auth/session.ts             Session storage and role checks
    ├── pages/LoginPage.tsx         Sign-in form
    ├── components/TicketDetail.tsx Ticket view
    ├── components/CommentList.tsx  Comment list
    ├── components/Modal.tsx        Dialog used for session warnings
    └── styles/app.css              Styles
```

## Ground rules

- **Read everything before you write anything.** Some issues only make sense once you have seen how two files interact.
- **You may use documentation, search, and AI tools.** You must be able to explain every finding in your own words, because your interviewer will ask you to walk through them.
- **Do not contact any live system.** Any keys, tokens, or URLs in the code are placeholders.
- **You do not need to fix everything.** Prioritise. A well-explained finding is worth more than a long unranked list.
- **Say what you are unsure about.** Marking a finding as "probable" or "needs confirmation" is good practice.

---

## Part A: Review (35 minutes)

Produce a findings table. Use one row per finding.

| ID | File and location | Category | Severity | What is wrong | Why it matters | Suggested fix |
|----|-------------------|----------|----------|---------------|----------------|---------------|

**Categories:** Security, React, JavaScript, HTML/CSS/Accessibility, Other

**Severity scale:**

| Severity | Meaning |
|----------|---------|
| Critical | Exploitable now, or exposes secrets or customer data. Blocks merge. |
| High | Significant security, correctness, or accessibility failure. Blocks merge. |
| Medium | Real defect or weakness with limited blast radius. Fix before release. |
| Low | Hygiene, maintainability, or minor best-practice gap. Can be a follow-up. |

At the end of Part A, write two or three sentences giving your **merge recommendation**: which findings block the merge, and which can become follow-up tickets.

---

## Part B: Fix (15 minutes)

Choose the **three most severe** findings from Part A. For each one:

1. Write the corrected code. Snippets are fine.
2. Name one trade-off of your fix. For example: usability, performance, compatibility with other systems, or developer effort.

---

## Part C: Innovation and judgement (10 minutes discussion)

Be ready to answer these three questions. You may write short notes beforehand.

1. **Prevention, not detection.** If you could make this whole class of bug (XSS, open redirect, token leakage, injection) hard to write by default across the team, what would you put in place? Consider code patterns, lint rules, CI tooling, and architecture. Name the trade-offs.
2. **Embedding.** This widget runs inside third-party portals, and the host page currently passes the user's session to it by `postMessage`. How would you redesign identity handoff between a host page and an embedded widget? Describe the threats you are designing against.
3. **AI-assisted code.** Assume an AI assistant wrote most of this change. What would you check specifically because AI-generated code tends to fail in particular ways? Where would you *not* trust an AI reviewer, and how would you use one productively?

---

## What we are looking for

We want to see how you think, not whether you can name every technique. Strong reviewers:

- Explain **the attack or failure scenario**, not just the rule that is broken.
- Read across files and notice when two pieces of code interact.
- Separate what is **definitely wrong** from what is **a matter of style**.
- Propose fixes that a team can actually adopt, and admit the costs.
- Know where the browser and React already protect you, and where they do not.

Good luck. If anything in the brief is unclear, ask your interviewer. Asking a clarifying question is fine.
