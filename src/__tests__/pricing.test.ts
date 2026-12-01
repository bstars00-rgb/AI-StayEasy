// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest'
import { PERIOD_IDS, PLAN_IDS } from '../lib/plansI18n'
import { PLAN_OFFERS, TARGET_PERIOD, isOpen, quote, usd } from '../lib/pricing'
import { subscription } from '../lib/subscription'

describe('subscription prices', () => {
  it('sells Getaway at $5 a month, $27 for 6 months and $45 for a year', () => {
    expect(quote('getaway', 'monthly')).toEqual({ months: 1, total: 5, perMonth: 5, listTotal: 5, savePct: 0 })
    expect(quote('getaway', 'semiannual')).toEqual({ months: 6, total: 27, perMonth: 4.5, listTotal: 30, savePct: 10 })
    expect(quote('getaway', 'annual')).toEqual({ months: 12, total: 45, perMonth: 3.75, listTotal: 60, savePct: 25 })
  })

  it('makes the target period, one year, the cheapest per month — and longer always cheaper', () => {
    expect(TARGET_PERIOD).toBe('annual')
    for (const plan of PLAN_IDS.filter(isOpen)) {
      const perMonth = PERIOD_IDS.map((p) => quote(plan, p)!.perMonth)
      expect(perMonth, plan).toEqual([...perMonth].sort((a, b) => b - a))
      expect(new Set(perMonth).size, plan).toBe(perMonth.length)
      expect(quote(plan, TARGET_PERIOD)!.perMonth).toBe(Math.min(...perMonth))
    }
  })

  it('keeps Voyager ($10) and Nomad ($15) closed: announced, not on sale', () => {
    expect(PLAN_IDS.filter(isOpen)).toEqual(['getaway'])
    expect([PLAN_OFFERS.voyager.monthly, PLAN_OFFERS.nomad.monthly]).toEqual([10, 15])
    for (const plan of ['voyager', 'nomad'] as const) for (const p of PERIOD_IDS) expect(quote(plan, p), `${plan}/${p}`).toBeNull()
  })

  it('writes dollars without needless decimals', () => {
    expect([usd(5), usd(45), usd(3.75), usd(4.5)]).toEqual(['$5', '$45', '$3.75', '$4.50'])
  })
})

describe('requesting a plan', () => {
  beforeEach(() => window.localStorage.clear())

  it('records an open plan and ignores a closed one, keeping any earlier request', () => {
    subscription.request('ann@gmail.com', 'voyager', 'annual')
    expect(subscription.get('ann@gmail.com')).toBeNull()
    subscription.request('ann@gmail.com', 'getaway', 'annual')
    subscription.request('ann@gmail.com', 'nomad', 'monthly')
    expect(subscription.get('ann@gmail.com')).toMatchObject({ plan: 'getaway', period: 'annual' })
  })
})
