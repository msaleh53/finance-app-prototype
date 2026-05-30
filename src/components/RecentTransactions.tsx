import { Inbox, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useFinance } from "@/context/FinanceContext"
import { CATEGORY_ICONS } from "@/lib/constants"
import type { Transaction } from "@/lib/types"
import { cn, formatCurrency, formatDate } from "@/lib/utils"

export function TransactionRow({
  transaction,
  onDelete,
}: {
  transaction: Transaction
  onDelete: (id: string) => void
}) {
  const Icon = CATEGORY_ICONS[transaction.category]
  const isIncome = transaction.type === "income"
  return (
    <div className="flex items-center gap-3 py-3">
      <div
        className={cn(
          "rounded-full p-2",
          isIncome ? "bg-income/10 text-income" : "bg-expense/10 text-expense"
        )}
      >
        <Icon className="size-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{transaction.category}</p>
        <p className="text-muted-foreground truncate text-xs">
          {transaction.note || formatDate(transaction.date)}
          {transaction.note && ` · ${formatDate(transaction.date)}`}
          {transaction.isRecurring && " · Recurring"}
        </p>
      </div>
      <span
        className={cn(
          "shrink-0 text-sm font-semibold tabular-nums",
          isIncome ? "text-income" : "text-expense"
        )}
      >
        {isIncome ? "+" : "-"}
        {formatCurrency(transaction.amount)}
      </span>
      <Button
        variant="ghost"
        size="icon"
        className="text-muted-foreground hover:text-expense size-8 shrink-0"
        onClick={() => onDelete(transaction.id)}
        aria-label="Delete transaction"
      >
        <Trash2 className="size-4" />
      </Button>
    </div>
  )
}

export function RecentTransactions() {
  const { transactions, deleteTransaction } = useFinance()
  const recent = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 10)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent transactions</CardTitle>
        <CardDescription>Your latest activity</CardDescription>
      </CardHeader>
      <CardContent>
        {recent.length === 0 ? (
          <div className="text-muted-foreground flex h-40 flex-col items-center justify-center gap-2 text-center">
            <Inbox className="size-10 opacity-40" />
            <p className="text-sm">No transactions yet. Tap “Add” to log one.</p>
          </div>
        ) : (
          <div className="divide-y">
            {recent.map((t) => (
              <TransactionRow key={t.id} transaction={t} onDelete={deleteTransaction} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
