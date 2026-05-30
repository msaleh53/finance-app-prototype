import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react"

import { STORAGE_KEY } from "@/lib/constants"
import type { Transaction } from "@/lib/types"
import { uuid } from "@/lib/utils"
import { useLocalStorage } from "@/hooks/useLocalStorage"

interface FinanceContextValue {
  transactions: Transaction[]
  addTransaction: (input: Omit<Transaction, "id">) => void
  deleteTransaction: (id: string) => void
}

const FinanceContext = createContext<FinanceContextValue | null>(null)

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>(STORAGE_KEY, [])

  const addTransaction = useCallback(
    (input: Omit<Transaction, "id">) => {
      setTransactions((prev) => [{ ...input, id: uuid() }, ...prev])
    },
    [setTransactions]
  )

  const deleteTransaction = useCallback(
    (id: string) => {
      setTransactions((prev) => prev.filter((t) => t.id !== id))
    },
    [setTransactions]
  )

  const value = useMemo(
    () => ({ transactions, addTransaction, deleteTransaction }),
    [transactions, addTransaction, deleteTransaction]
  )

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
}

export function useFinance() {
  const ctx = useContext(FinanceContext)
  if (!ctx) {
    throw new Error("useFinance must be used within a FinanceProvider")
  }
  return ctx
}
