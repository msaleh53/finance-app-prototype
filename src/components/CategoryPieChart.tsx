import { PieChartIcon } from "lucide-react"
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { CategoryTotal } from "@/hooks/useFinanceCalculations"
import { CATEGORY_COLORS } from "@/lib/constants"
import { formatCurrency } from "@/lib/utils"

export function CategoryPieChart({ data }: { data: CategoryTotal[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending by category</CardTitle>
        <CardDescription>This month's expenses</CardDescription>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <div className="text-muted-foreground flex h-64 flex-col items-center justify-center gap-2 text-center">
            <PieChartIcon className="size-10 opacity-40" />
            <p className="text-sm">No expenses this month yet.</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="h-48 w-48 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="total"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    innerRadius={50}
                    paddingAngle={2}
                  >
                    {data.map((entry) => (
                      <Cell key={entry.category} fill={CATEGORY_COLORS[entry.category]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => formatCurrency(Number(value))}
                    contentStyle={{ borderRadius: 8, fontSize: 13 }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="grid w-full flex-1 gap-2">
              {data.map((entry) => (
                <li key={entry.category} className="flex items-center gap-2 text-sm">
                  <span
                    className="size-3 shrink-0 rounded-full"
                    style={{ backgroundColor: CATEGORY_COLORS[entry.category] }}
                  />
                  <span className="flex-1 truncate">{entry.category}</span>
                  <span className="font-medium tabular-nums">
                    {formatCurrency(entry.total)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
