import { Moon, Sun, Wallet } from "lucide-react"

import { CategoryPieChart } from "@/components/CategoryPieChart"
import { HistoryPage } from "@/components/HistoryPage"
import { RecentTransactions } from "@/components/RecentTransactions"
import { RecurringTracker } from "@/components/RecurringTracker"
import { SummaryCards } from "@/components/SummaryCards"
import { TransactionForm } from "@/components/TransactionForm"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FinanceProvider, useFinance } from "@/context/FinanceContext"
import { useFinanceCalculations } from "@/hooks/useFinanceCalculations"
import { useTheme } from "@/hooks/useTheme"

function Dashboard() {
  const { transactions } = useFinance()
  const calc = useFinanceCalculations(transactions)

  return (
    <div className="grid gap-4">
      <SummaryCards calc={calc} />
      <div className="grid gap-4 lg:grid-cols-2">
        <CategoryPieChart data={calc.expensesByCategory} />
        <RecurringTracker />
      </div>
      <RecentTransactions />
    </div>
  )
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <Button
      variant="ghost"
      size="icon"
      className="ml-auto"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
    </Button>
  )
}

function App() {
  return (
    <FinanceProvider>
      <div className="bg-background text-foreground flex h-svh flex-col">
        <header className="shrink-0 border-b">
          <div className="mx-auto flex max-w-4xl items-center gap-2 px-4 py-3">
            <div className="bg-primary text-primary-foreground rounded-lg p-1.5">
              <Wallet className="size-5" />
            </div>
            <h1 className="text-lg font-semibold tracking-tight">SpendWise</h1>
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-4xl px-4 py-6">
            <Tabs defaultValue="dashboard">
              <TabsList className="mb-4">
                <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
                <TabsTrigger value="history">History</TabsTrigger>
              </TabsList>
              <TabsContent value="dashboard">
                <Dashboard />
              </TabsContent>
              <TabsContent value="history">
                <HistoryPage />
              </TabsContent>
            </Tabs>
          </div>
        </main>

        <TransactionForm />
      </div>
    </FinanceProvider>
  )
}

export default App
