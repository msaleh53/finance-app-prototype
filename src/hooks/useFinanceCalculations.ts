import { useMemo } from "react"

import type { Category, Transaction } from "@/lib/types"
import { monthKey } from "@/lib/utils"

export interface CategoryTotal {
  category: Category
  total: number
}

export interface FinanceCalculations {
  totalIncome: number
  totalExpense: number
  totalBalance: number
  monthlyIncome: number
  monthlyExpense: number
  expensesByCategory: CategoryTotal[]
}

/** Derive summary totals from a list of transactions for the given month (defaults to current). */
export function useFinanceCalculations(
  transactions: Transaction[],
  month: string = new Date().toISOString().slice(0, 7)
): FinanceCalculations {
  return useMemo(() => {
    let totalIncome = 0
    let totalExpense = 0
    let monthlyIncome = 0
    let monthlyExpense = 0
    const byCategory = new Map<Category, number>()

    for (const t of transactions) {
      const inMonth = monthKey(t.date) === month
      if (t.type === "income") {
        totalIncome += t.amount
        if (inMonth) monthlyIncome += t.amount
      } else {
        totalExpense += t.amount
        if (inMonth) {
          monthlyExpense += t.amount
          byCategory.set(t.category, (byCategory.get(t.category) ?? 0) + t.amount)
        }
      }
    }

    const expensesByCategory: CategoryTotal[] = Array.from(byCategory.entries())
      .map(([category, total]) => ({ category, total }))
      .sort((a, b) => b.total - a.total)

    return {
      totalIncome,
      totalExpense,
      totalBalance: totalIncome - totalExpense,
      monthlyIncome,
      monthlyExpense,
      expensesByCategory,
    }
  }, [transactions, month])
}
