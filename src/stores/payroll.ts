import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { PAYSLIPS } from '@/data/mock'
import type { Payslip } from '@/data/types'

interface PayrollState {
  payslips: Payslip[]
  /** persisted competence selection (e.g. "2026-05") */
  period: string
  setPeriod: (period: string) => void
}

export const usePayrollStore = create<PayrollState>()(
  persist(
    (set) => ({
      payslips: PAYSLIPS,
      period: '2026-05',
      setPeriod(period) {
        set({ period })
      },
    }),
    { name: 'hr-payroll', partialize: (s) => ({ period: s.period }) }
  )
)
