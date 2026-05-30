import { useMemo, useState } from "react"
import { Inbox, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useFinance } from "@/context/FinanceContext"
import { cn, formatCurrency, formatDate, monthKey } from "@/lib/utils"

const ALL = "all"

function monthLabel(key: string) {
  const [y, m] = key.split("-")
  return new Date(Number(y), Number(m) - 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  })
}

export function HistoryPage() {
  const { transactions, deleteTransaction } = useFinance()
  const [month, setMonth] = useState<string>(ALL)

  const months = useMemo(() => {
    const set = new Set(transactions.map((t) => monthKey(t.date)))
    return Array.from(set).sort((a, b) => b.localeCompare(a))
  }, [transactions])

  const rows = useMemo(() => {
    return [...transactions]
      .filter((t) => month === ALL || monthKey(t.date) === month)
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [transactions, month])

  return (
    <Card>
      <CardHeader className="grid-cols-[1fr_auto]">
        <div className="grid gap-1.5">
          <CardTitle>All transactions</CardTitle>
          <CardDescription>{rows.length} entries</CardDescription>
        </div>
        <Select value={month} onValueChange={setMonth}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All months</SelectItem>
            {months.map((m) => (
              <SelectItem key={m} value={m}>
                {monthLabel(m)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        {rows.length === 0 ? (
          <div className="text-muted-foreground flex h-48 flex-col items-center justify-center gap-2 text-center">
            <Inbox className="size-10 opacity-40" />
            <p className="text-sm">No transactions for this period.</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="hidden sm:table-cell">Note</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((t) => {
                const isIncome = t.type === "income"
                return (
                  <TableRow key={t.id}>
                    <TableCell className="text-muted-foreground">
                      {formatDate(t.date)}
                    </TableCell>
                    <TableCell className="font-medium">
                      {t.category}
                      {t.isRecurring && (
                        <span className="text-muted-foreground ml-1 text-xs">↻</span>
                      )}
                    </TableCell>
                    <TableCell className="text-muted-foreground hidden max-w-[200px] truncate sm:table-cell">
                      {t.note || "—"}
                    </TableCell>
                    <TableCell
                      className={cn(
                        "text-right font-semibold tabular-nums",
                        isIncome ? "text-income" : "text-expense"
                      )}
                    >
                      {isIncome ? "+" : "-"}
                      {formatCurrency(t.amount)}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-expense size-8"
                        onClick={() => deleteTransaction(t.id)}
                        aria-label="Delete transaction"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}
