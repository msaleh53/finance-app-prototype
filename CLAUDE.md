# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

SpendWise is a privacy-first personal finance tracker. There is no backend and no accounts — all data lives in the browser's `localStorage`. Stack: React 19 + Vite + TypeScript, Tailwind CSS v4, shadcn/ui (Radix primitives), Recharts, Lucide icons.

> Note: `package.json`'s `name` is `tmpvite` and the initial git commit mentions a single-file `spendwise/index.html` — that file no longer exists. The real app is the Vite/React project rooted at `src/`.

## Commands

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # tsc -b (type-check) then vite build → dist/
npm run preview  # serve the production build
npm run lint     # eslint over **/*.{ts,tsx}
```

There is no test runner configured. The verification gate is `npm run build` (its `tsc -b` step is the type-check) plus `npm run lint`; behavior is checked by running `npm run dev`.

## Architecture

The transaction list is the single piece of persisted state; everything shown in the UI is derived from it on the fly.

- **State lives in `FinanceContext`** (`src/context/FinanceContext.tsx`). It exposes exactly `transactions`, `addTransaction`, and `deleteTransaction` via the `useFinance()` hook (throws if used outside `<FinanceProvider>`, which wraps the whole app in `App.tsx`). `addTransaction` takes `Omit<Transaction, "id">`, stamps an `id` via `uuid()`, and prepends newest-first. There is no edit/update or clear-all — adding those means extending this context, not mutating state elsewhere.

- **Persistence** is the `useLocalStorage` hook (`src/hooks/useLocalStorage.ts`), used by the context under the key `STORAGE_KEY = 'spendwise:transactions'` (in `src/lib/constants.ts`). It lazy-reads on init and writes on every change, with try/catch guards (private mode / quota). Never touch `localStorage` directly elsewhere — go through the context. To break/migrate persisted data, change `STORAGE_KEY`.

- **Derived values are computed, never stored.** `useFinanceCalculations(transactions, month?)` (`src/hooks/useFinanceCalculations.ts`) memoizes totals: `totalIncome/totalExpense/totalBalance` (all-time) and `monthlyIncome/monthlyExpense/expensesByCategory` (scoped to `month`, default current). It defines "this month" via `monthKey()` (the `YYYY-MM` slice of a transaction's ISO `date`).

- **Recurring logic** lives in `src/lib/recurring.ts` — it is *inferred*, not stored as separate templates. `getRecurringTemplates()` collapses past `isRecurring` transactions into unique templates by a `signature` (`type|category|note|amount|frequency`), keeping the latest posting date. `getUnpostedTemplates()` returns the **monthly** templates not yet posted in the current month (weekly is informational only). `RecurringTracker` renders these; "Post all" / "Post" call `templateToTransaction()` → `addTransaction()`.

- **Categories are fixed string-literal unions**, not objects. `Category` is defined in `src/lib/types.ts`; `src/lib/constants.ts` provides `INCOME_CATEGORIES` / `EXPENSE_CATEGORIES` arrays, `categoriesFor(type)`, and parallel `CATEGORY_ICONS` (Lucide) and `CATEGORY_COLORS` (pie-chart hex) records keyed by `Category`. Adding a category means updating the `Category` union **and** all three of these in lockstep (TS will flag the records if you miss one).

- **Layout** (`src/App.tsx`): a fixed header, a two-tab body — **Dashboard** (`SummaryCards`, `CategoryPieChart`, `RecurringTracker`, `RecentTransactions`) and **History** (`HistoryPage`: filter-by-month table with per-row delete) — and a persistent bottom bar holding the `TransactionForm` add-transaction dialog.

### Conventions

- **Path alias `@/` → `src/`** (configured in `vite.config.ts` and tsconfig). Import with `@/...`, not relative paths.
- **UI primitives** are shadcn/ui in `src/components/ui/` (config `components.json`, style "new-york", base color neutral). Add new primitives via the shadcn CLI; compose feature components in `src/components/`.
- **Formatting/helpers** all live in `src/lib/utils.ts`: `cn()` (clsx + tailwind-merge), `formatCurrency()` (hardcoded USD), `formatDate()`, `uuid()`, `monthKey()`, `todayISO()`. Reuse these rather than re-implementing.
- **Income vs. expense styling** uses dedicated `income` / `expense` Tailwind color tokens (e.g. `text-income`, `bg-expense/10`) defined in `src/index.css`.
- `Transaction` fields: `id, type, amount, category, date` (ISO `YYYY-MM-DD`), `note, isRecurring`, optional `frequency` (`'monthly' | 'weekly'`). `TransactionType = 'income' | 'expense'`.
