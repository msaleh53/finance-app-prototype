import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react"

import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import type { FinanceCalculations } from "@/hooks/useFinanceCalculations"
import { cn, formatCurrency } from "@/lib/utils"

export function SummaryCards({ calc }: { calc: FinanceCalculations }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <Card className="gap-2 py-5">
        <CardContent className="flex items-center justify-between">
          <div className="grid gap-1">
            <CardDescription>Total Balance</CardDescription>
            <CardTitle
              className={cn(
                "text-2xl tabular-nums",
                calc.totalBalance < 0 && "text-expense"
              )}
            >
              {formatCurrency(calc.totalBalance)}
            </CardTitle>
          </div>
          <div className="bg-muted rounded-full p-2">
            <Wallet className="size-5" />
          </div>
        </CardContent>
      </Card>

      <Card className="gap-2 py-5">
        <CardContent className="flex items-center justify-between">
          <div className="grid gap-1">
            <CardDescription>Income this month</CardDescription>
            <CardTitle className="text-income text-2xl tabular-nums">
              {formatCurrency(calc.monthlyIncome)}
            </CardTitle>
          </div>
          <div className="bg-income/10 text-income rounded-full p-2">
            <ArrowUpRight className="size-5" />
          </div>
        </CardContent>
      </Card>

      <Card className="gap-2 py-5">
        <CardContent className="flex items-center justify-between">
          <div className="grid gap-1">
            <CardDescription>Expenses this month</CardDescription>
            <CardTitle className="text-expense text-2xl tabular-nums">
              {formatCurrency(calc.monthlyExpense)}
            </CardTitle>
          </div>
          <div className="bg-expense/10 text-expense rounded-full p-2">
            <ArrowDownRight className="size-5" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
