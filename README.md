# SpendWise — Manual Finance Tracker

A privacy-first personal finance tracker. All data lives in your browser's
`localStorage` — no backend, no accounts.

## Stack
React 19 · Vite · TypeScript · Tailwind CSS v4 · Shadcn/UI · Recharts · Lucide

## Develop
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## Features
- **Quick Add** — log income or expenses (amount, category, date, note, recurring toggle).
- **Dashboard** — total balance + monthly income/expense cards, a spending-by-category pie chart.
- **Recurring** — track monthly fixed costs; prompts to "Post all" recurring items not yet logged this month.
- **History** — full table of entries, filter by month, delete any row.

## Structure
```
src/
├── components/   UI (TransactionForm, SummaryCards, CategoryPieChart, …) + ui/ (shadcn)
├── context/      FinanceContext — global transaction state
├── hooks/        useLocalStorage, useFinanceCalculations
├── lib/          types, constants, utils, recurring
└── App.tsx       layout + Dashboard/History tabs
```
