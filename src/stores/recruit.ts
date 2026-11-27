import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CANDIDATES, JOBS } from '@/data/mock'
import type { Candidate, Job, StageId } from '@/data/types'

interface RecruitState {
  jobs: Job[]
  candidates: Candidate[]
  /** persisted ATS board filter (selected job, '' = all) */
  jobFilter: number | ''

  addCandidate: (c: Omit<Candidate, 'id' | 'avatar' | 'appliedAt'>) => Candidate
  updateCandidate: (id: number, patch: Partial<Candidate>) => void
  removeCandidate: (id: number) => void
  /** Kanban: move a candidate to a new pipeline stage. */
  moveStage: (id: number, stage: StageId) => void

  addJob: (j: Omit<Job, 'id' | 'postedAt'>) => Job
  updateJob: (id: number, patch: Partial<Job>) => void
  setJobFilter: (jobId: number | '') => void
}

let seq = 2000
const nextId = () => ++seq
const _PEOPLE = ['1500648767791-00dcc994a43e','1494790108377-be9c29b29330','1507003211169-0a1dd7228f2d','1438761681033-6461ffad8d80','1633332755192-727a05c4013d','1573496359142-b8d87734a5a2']
function _hash(s: string): number { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h }
const av = (id: number) => `https://images.unsplash.com/photo-${_PEOPLE[_hash(`cand-${id}`) % _PEOPLE.length]}?w=120&h=120&fit=crop&q=70&auto=format`
const today = () => new Date().toISOString().slice(0, 10)

export const useRecruitStore = create<RecruitState>()(
  persist(
    (set, get) => ({
      jobs: JOBS,
      candidates: CANDIDATES,
      jobFilter: '',

      addCandidate(c) {
        const id = nextId()
        const candidate: Candidate = { ...c, id, avatar: av(id), appliedAt: today() }
        set({ candidates: [candidate, ...get().candidates] })
        return candidate
      },
      updateCandidate(id, patch) {
        set({ candidates: get().candidates.map((c) => (c.id === id ? { ...c, ...patch } : c)) })
      },
      removeCandidate(id) {
        set({ candidates: get().candidates.filter((c) => c.id !== id) })
      },
      moveStage(id, stage) {
        set({ candidates: get().candidates.map((c) => (c.id === id ? { ...c, stage } : c)) })
      },

      addJob(j) {
        const id = nextId()
        const job: Job = { ...j, id, postedAt: today() }
        set({ jobs: [job, ...get().jobs] })
        return job
      },
      updateJob(id, patch) {
        set({ jobs: get().jobs.map((j) => (j.id === id ? { ...j, ...patch } : j)) })
      },
      setJobFilter(jobId) {
        set({ jobFilter: jobId })
      },
    }),
    {
      name: 'hr-recruit',
      partialize: (s) => ({ jobs: s.jobs, candidates: s.candidates, jobFilter: s.jobFilter }),
    }
  )
)
