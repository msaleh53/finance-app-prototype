import { useState } from "react"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useFinance } from "@/context/FinanceContext"
import { categoriesFor } from "@/lib/constants"
import type { Category, Frequency, TransactionType } from "@/lib/types"
import { todayISO } from "@/lib/utils"

export function TransactionForm() {
  const { addTransaction } = useFinance()
  const [open, setOpen] = useState(false)

  const [type, setType] = useState<TransactionType>("expense")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState<Category | "">("")
  const [date, setDate] = useState(todayISO())
  const [note, setNote] = useState("")
  const [isRecurring, setIsRecurring] = useState(false)
  const [frequency, setFrequency] = useState<Frequency>("monthly")

  const numericAmount = parseFloat(amount)
  const isValid = numericAmount > 0 && category !== ""

  function reset() {
    setType("expense")
    setAmount("")
    setCategory("")
    setDate(todayISO())
    setNote("")
    setIsRecurring(false)
    setFrequency("monthly")
  }

  function handleTypeChange(value: string) {
    if (value !== "income" && value !== "expense") return
    setType(value)
    setCategory("") // reset category since the list changes
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isValid) return
    addTransaction({
      type,
      amount: numericAmount,
      category: category as Category,
      date,
      note: note.trim(),
      isRecurring,
      frequency: isRecurring ? frequency : undefined,
    })
    reset()
    setOpen(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) reset()
      }}
    >
      <div className="bg-background shrink-0 border-t px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-4xl sm:justify-end">
          <DialogTrigger asChild>
            <Button size="lg" className="h-11 w-full gap-2 shadow-sm sm:w-auto sm:px-6">
              <Plus className="size-5" />
              Add transaction
            </Button>
          </DialogTrigger>
        </div>
      </div>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add transaction</DialogTitle>
          <DialogDescription>Log income or an expense.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <ToggleGroup
            type="single"
            value={type}
            onValueChange={handleTypeChange}
            variant="outline"
            className="w-full"
          >
            <ToggleGroupItem
              value="income"
              className="data-[state=on]:bg-income data-[state=on]:text-white"
            >
              Income
            </ToggleGroupItem>
            <ToggleGroupItem
              value="expense"
              className="data-[state=on]:bg-expense data-[state=on]:text-white"
            >
              Expense
            </ToggleGroupItem>
          </ToggleGroup>

          <div className="grid gap-2">
            <Label htmlFor="amount">Amount</Label>
            <Input
              id="amount"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              autoFocus
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as Category)}>
              <SelectTrigger id="category" className="w-full">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categoriesFor(type).map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="note">Note (optional)</Label>
            <Input
              id="note"
              placeholder="e.g. Groceries at Whole Foods"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between rounded-md border p-3">
            <div className="grid gap-0.5">
              <Label htmlFor="recurring">Recurring</Label>
              <span className="text-muted-foreground text-xs">
                Repeats automatically each period
              </span>
            </div>
            <Switch id="recurring" checked={isRecurring} onCheckedChange={setIsRecurring} />
          </div>

          {isRecurring && (
            <div className="grid gap-2">
              <Label htmlFor="frequency">Frequency</Label>
              <Select value={frequency} onValueChange={(v) => setFrequency(v as Frequency)}>
                <SelectTrigger id="frequency" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <DialogFooter>
            <Button type="submit" disabled={!isValid}>
              Add transaction
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
