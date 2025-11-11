# TaskGlitch — Bug Fixes

This repository contains a Task Management Web App. I applied a set of bug fixes requested in the SDE assignment PDF. This README summarizes the fixes, how to run locally, and suggested next steps for deployment.

## Summary of fixes

- BUG 1 — Double Fetch: removed an opportunistic second fetch in `src/hooks/useTasks.ts` to prevent duplicate data loads.
- BUG 2 — Undo Snackbar: added `clearLastDeleted()` and wired it in `src/App.tsx` so the last-deleted task is cleared when the snackbar closes.
- BUG 3 — Unstable Sorting: replaced random tie-breaker in `src/utils/logic.ts` with deterministic tie-breaker (title alphabetical, then createdAt newest-first).
- BUG 4 — Double Dialog Opening: stopped event propagation on Edit/Delete icon buttons in `src/components/TaskTable.tsx` so the row click doesn't also open the view dialog.
- BUG 5 — ROI Errors: hardened `computeROI` in `src/utils/logic.ts` to return `null` for invalid inputs and format ROI to two decimals; UI shows `—` for N/A.
- CSV export: stabilized headers and implemented proper CSV field escaping in `src/utils/csv.ts`.

Files changed (high level):

- `src/utils/logic.ts`
- `src/utils/csv.ts`
- `src/hooks/useTasks.ts`
- `src/context/TasksContext.tsx`
- `src/components/TaskTable.tsx`
- `src/components/ChartsDashboard.tsx`
- `src/App.tsx`
- `src/components/TaskForm.tsx` (ensure createdAt/completedAt present)
- `vite.config.ts` (ESM-safe path resolution on Windows)

## How to run locally

1. Install dependencies

```cmd
cd "d:\Users\nagar\Downloads\task glitch main"
npm install
```

2. Run the development server

```cmd
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

3. Build for production

```cmd
npm run build
```

## Manual verification checklist

- Refresh the app repeatedly: no duplicate tasks should appear.
- Delete -> Undo: undo restores only during snackbar window; once snackbar auto-hides, Undo should not restore older tasks.
- Sorting: tasks with identical ROI & priority should preserve the same order on reloads.
- Clicking Edit/Delete buttons should not also open the View dialog.
- ROI display: no `Infinity`/`NaN`; `—` is shown for invalid ROI; chart buckets include `N/A`.
- CSV export: fields with commas/quotes/newlines are correctly quoted and escaped.

## Deploying to Vercel / Netlify

- This is a standard Vite + React app. For Vercel, connect the repository and use `npm run build` as the build command and `dist/` as the output directory. For Netlify, do the same.

## Next steps I can take

- Create a clean commit history (squash or split edits into logical commits) and push to your GitHub repo.
- Deploy to Vercel and provide a public URL.
- Add unit tests for utilities (ROI, sorting) and a small e2e smoke test.

If you want me to deploy the app now, I can prepare a Vercel-ready deployment setup and attempt to deploy (I will need your confirmation and optionally a GitHub push or repository access). If you'd rather run locally first, run the dev server and check the manual verification checklist above, then paste any issues back here and I'll iterate.
