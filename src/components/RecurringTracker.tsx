import { useMemo } from "react"
import { CalendarClock, Repeat } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useFinance } from "@/context/FinanceContext"
import { CATEGORY_ICONS } from "@/lib/constants"
import {
  getRecurringTemplates,
  getUnpostedTemplates,
  templateToTransaction,
  type RecurringTemplate,
} from "@/lib/recurring"
import { cn, formatCurrency, todayISO } from "@/lib/utils"

export function RecurringTracker() {
  const { transactions, addTransaction } = useFinance()

  const templates = useMemo(() => getRecurringTemplates(transactions), [transactions])
  const unposted = useMemo(() => getUnpostedTemplates(transactions), [transactions])

  function post(tpl: RecurringTemplate) {
    addTransaction(templateToTransaction(tpl, todayISO()))
  }

  function postAll() {
    const date = todayISO()
    unposted.forEach((tpl) => addTransaction(templateToTransaction(tpl, date)))
  }

  if (templates.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Monthly fixed costs</CardTitle>
          <CardDescription>Recurring income & expenses</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-muted-foreground flex h-32 flex-col items-center justify-center gap-2 text-center">
            <Repeat className="size-8 opacity-40" />
            <p className="text-sm">
              No recurring items yet. Toggle “Recurring” when adding one.
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly fixed costs</CardTitle>
        <CardDescription>Recurring income & expenses</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        {unposted.length > 0 && (
          <div className="bg-accent flex items-center gap-3 rounded-md p-3">
            <CalendarClock className="size-5 shrink-0" />
            <div className="flex-1 text-sm">
              <p className="font-medium">
                {unposted.length} recurring{" "}
                {unposted.length === 1 ? "item hasn't" : "items haven't"} been posted this
                month.
              </p>
            </div>
            <Button size="sm" onClick={postAll}>
              Post all
            </Button>
          </div>
        )}

        <div className="divide-y">
          {templates.map((tpl) => {
            const Icon = CATEGORY_ICONS[tpl.category]
            const isUnposted = unposted.some((u) => u.signature === tpl.signature)
            const isIncome = tpl.type === "income"
            return (
              <div key={tpl.signature} className="flex items-center gap-3 py-3">
                <div
                  className={cn(
                    "rounded-full p-2",
                    isIncome ? "bg-income/10 text-income" : "bg-expense/10 text-expense"
                  )}
                >
                  <Icon className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {tpl.note || tpl.category}
                  </p>
                  <p className="text-muted-foreground text-xs capitalize">
                    {tpl.frequency}
                  </p>
                </div>
                <span
                  className={cn(
                    "shrink-0 text-sm font-semibold tabular-nums",
                    isIncome ? "text-income" : "text-expense"
                  )}
                >
                  {formatCurrency(tpl.amount)}
                </span>
                {tpl.frequency === "monthly" && isUnposted && (
                  <Button size="sm" variant="outline" onClick={() => post(tpl)}>
                    Post
                  </Button>
                )}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
