import type { Transaction } from "./types"
import { monthKey } from "./utils"

/** A recurring template derived from past recurring transactions. */
export interface RecurringTemplate {
  signature: string
  type: Transaction["type"]
  amount: number
  category: Transaction["category"]
  note: string
  frequency: NonNullable<Transaction["frequency"]>
  lastPosted: string // ISO date of most recent occurrence
}

function signatureOf(t: Transaction) {
  return [t.type, t.category, t.note, t.amount, t.frequency].join("|")
}

/**
 * Collapse recurring transactions into unique templates, keeping the most
 * recent posting date for each. Only monthly templates are tracked for the
 * "post this month" prompt (weekly is informational).
 */
export function getRecurringTemplates(transactions: Transaction[]): RecurringTemplate[] {
  const map = new Map<string, RecurringTemplate>()
  for (const t of transactions) {
    if (!t.isRecurring || !t.frequency) continue
    const signature = signatureOf(t)
    const existing = map.get(signature)
    if (!existing || t.date > existing.lastPosted) {
      map.set(signature, {
        signature,
        type: t.type,
        amount: t.amount,
        category: t.category,
        note: t.note,
        frequency: t.frequency,
        lastPosted: existing ? (t.date > existing.lastPosted ? t.date : existing.lastPosted) : t.date,
      })
    }
  }
  return Array.from(map.values()).sort((a, b) => a.category.localeCompare(b.category))
}

/**
 * Monthly recurring templates that have NOT been posted in the current month.
 */
export function getUnpostedTemplates(
  transactions: Transaction[],
  month: string = new Date().toISOString().slice(0, 7)
): RecurringTemplate[] {
  return getRecurringTemplates(transactions).filter(
    (tpl) => tpl.frequency === "monthly" && monthKey(tpl.lastPosted) !== month
  )
}

/** Build a new transaction (minus id) from a template for the given date. */
export function templateToTransaction(
  tpl: RecurringTemplate,
  date: string
): Omit<Transaction, "id"> {
  return {
    type: tpl.type,
    amount: tpl.amount,
    category: tpl.category,
    note: tpl.note,
    date,
    isRecurring: true,
    frequency: tpl.frequency,
  }
}
