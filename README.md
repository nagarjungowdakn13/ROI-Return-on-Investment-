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

<img width="1919" height="912" alt="image" src="https://github.com/user-attachments/assets/ab1b1433-1fbb-4335-b8b3-aae0d14cd155" />

<img width="1481" height="811" alt="image" src="https://github.com/user-attachments/assets/6451303b-e970-42a7-b8bc-d7993b21c323" />

<img width="1498" height="800" alt="image" src="https://github.com/user-attachments/assets/256531bc-495e-4bc8-a250-b65c251edb0a" />

<img width="1146" height="625" alt="image" src="https://github.com/user-attachments/assets/3a196990-286f-4aae-ad20-5a6f79af8735" />

<img width="1144" height="888" alt="image" src="https://github.com/user-attachments/assets/12170290-4314-49e1-a27c-b7bde9da10e7" />
