import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { LEAVE_REQUESTS, TIME_ENTRIES } from '@/data/mock'
import type { LeaveRequest, TimeEntry } from '@/data/types'

interface TimeState {
  entries: TimeEntry[]
  requests: LeaveRequest[]
  /** persisted period filter for the time sheet */
  period: { from: string; to: string }

  approve: (id: number) => void
  reject: (id: number) => void
  addRequest: (r: Omit<LeaveRequest, 'id' | 'status' | 'requestedAt'>) => LeaveRequest
  setPeriod: (from: string, to: string) => void
}

let seq = 3000
const nextId = () => ++seq

export const useTimeStore = create<TimeState>()(
  persist(
    (set, get) => ({
      entries: TIME_ENTRIES,
      requests: LEAVE_REQUESTS,
      period: { from: '2026-05-25', to: '2026-05-29' },

      approve(id) {
        set({ requests: get().requests.map((r) => (r.id === id ? { ...r, status: 'approved' } : r)) })
      },
      reject(id) {
        set({ requests: get().requests.map((r) => (r.id === id ? { ...r, status: 'rejected' } : r)) })
      },
      addRequest(r) {
        const id = nextId()
        const request: LeaveRequest = { ...r, id, status: 'pending', requestedAt: new Date().toISOString().slice(0, 10) }
        set({ requests: [request, ...get().requests] })
        return request
      },
      setPeriod(from, to) {
        set({ period: { from, to } })
      },
    }),
    {
      name: 'hr-time',
      partialize: (s) => ({ entries: s.entries, requests: s.requests, period: s.period }),
    }
  )
)
