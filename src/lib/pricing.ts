import { PERIOD_IDS, type PeriodId, type PlanId } from './plansI18n'

/**
 * Traveler subscription prices, in US dollars. This table is the only place an amount
 * is written; every screen derives what it shows (monthly equivalent, saving) from it.
 *
 * Getaway is open. Voyager and Nomad are announced with their monthly price but cannot
 * be requested yet; opening one means setting `open` and giving it all three periods.
 * No payment is connected: a subscription is still a request that charges nothing.
 * The voucher count per plan shown next to these prices lives in the wallet
 * (VOUCHERS_PER_PERIOD).
 */
export interface PlanOffer {
  open: boolean
  /** Price of one month, billed monthly. */
  monthly: number
  /** What one longer period costs in total. Only open plans have these. */
  semiannual?: number
  annual?: number
}

export const PLAN_OFFERS: Record<PlanId, PlanOffer> = {
  getaway: { open: true, monthly: 5, semiannual: 27, annual: 45 },
  voyager: { open: false, monthly: 10 },
  nomad: { open: false, monthly: 15 },
}

export const PERIOD_MONTHS: Record<PeriodId, number> = { monthly: 1, semiannual: 6, annual: 12 }

/** The period the business wants members on: preselected, and the cheapest per month. */
export const TARGET_PERIOD: PeriodId = 'annual'

export const isOpen = (plan: PlanId): boolean => PLAN_OFFERS[plan].open

export interface Quote {
  months: number
  /** What the member pays for one period. */
  total: number
  perMonth: number
  /** The same months bought one at a time. */
  listTotal: number
  /** Whole-percent saving against paying monthly; 0 for the monthly period. */
  savePct: number
}

/** The price of a plan for a billing period, or null when that combination is not on sale. */
export function quote(plan: PlanId, period: PeriodId): Quote | null {
  const offer = PLAN_OFFERS[plan]
  const total = offer[period]
  if (!offer.open || total === undefined || !PERIOD_IDS.includes(period)) return null
  const months = PERIOD_MONTHS[period]
  const listTotal = offer.monthly * months
  return { months, total, perMonth: total / months, listTotal, savePct: Math.round((1 - total / listTotal) * 100) }
}

/** $5, $45, $3.75 */
export const usd = (amount: number): string => `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}`
