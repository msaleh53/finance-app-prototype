import {
  Briefcase, TrendingUp, PiggyBank, Home, Zap, UtensilsCrossed,
  Repeat, Car, Clapperboard, ShoppingBag, HeartPulse, CircleDollarSign,
  type LucideIcon,
} from "lucide-react"
import type { Category, TransactionType } from "./types"

export const INCOME_CATEGORIES: Category[] = ['Salary', 'Side Hustle', 'Investment']

export const EXPENSE_CATEGORIES: Category[] = [
  'Rent/Mortgage', 'Utilities', 'Food', 'Subscriptions',
  'Transport', 'Entertainment', 'Shopping', 'Health', 'Other',
]

export function categoriesFor(type: TransactionType): Category[] {
  return type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
}

export const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  'Salary': Briefcase,
  'Side Hustle': TrendingUp,
  'Investment': PiggyBank,
  'Rent/Mortgage': Home,
  'Utilities': Zap,
  'Food': UtensilsCrossed,
  'Subscriptions': Repeat,
  'Transport': Car,
  'Entertainment': Clapperboard,
  'Shopping': ShoppingBag,
  'Health': HeartPulse,
  'Other': CircleDollarSign,
}

/** Distinct chart colors for expense categories (pie chart slices). */
export const CATEGORY_COLORS: Record<Category, string> = {
  'Salary': '#059669',
  'Side Hustle': '#10b981',
  'Investment': '#34d399',
  'Rent/Mortgage': '#e11d48',
  'Utilities': '#f59e0b',
  'Food': '#f97316',
  'Subscriptions': '#8b5cf6',
  'Transport': '#3b82f6',
  'Entertainment': '#ec4899',
  'Shopping': '#06b6d4',
  'Health': '#14b8a6',
  'Other': '#6b7280',
}

export const STORAGE_KEY = 'spendwise:transactions'
