import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { DEPARTMENTS, EMPLOYEES } from '@/data/mock'
import type { Department, Employee } from '@/data/types'
import type { EmployeeFilters } from '@/data/query'

interface PeopleState {
  employees: Employee[]
  departments: Department[]
  /** persisted filter draft for the employees table */
  filters: EmployeeFilters

  addEmployee: (e: Omit<Employee, 'id' | 'avatar'>) => Employee
  updateEmployee: (id: number, patch: Partial<Employee>) => void
  removeEmployee: (id: number) => void
  setFilters: (patch: Partial<EmployeeFilters>) => void
  resetFilters: () => void
}

let seq = 1000
const nextId = () => ++seq
const _PEOPLE = ['1500648767791-00dcc994a43e','1494790108377-be9c29b29330','1507003211169-0a1dd7228f2d','1438761681033-6461ffad8d80','1633332755192-727a05c4013d','1573496359142-b8d87734a5a2']
function _hash(s: string): number { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h }
const av = (id: number) => `https://images.unsplash.com/photo-${_PEOPLE[_hash(`hr-${id}`) % _PEOPLE.length]}?w=160&h=160&fit=crop&q=70&auto=format`

const EMPTY_FILTERS: EmployeeFilters = { query: '', departmentId: '', status: '', contract: '' }

export const usePeopleStore = create<PeopleState>()(
  persist(
    (set, get) => ({
      employees: EMPLOYEES,
      departments: DEPARTMENTS,
      filters: EMPTY_FILTERS,

      addEmployee(e) {
        const id = nextId()
        const employee: Employee = { ...e, id, avatar: av(id) }
        set({ employees: [employee, ...get().employees] })
        return employee
      },
      updateEmployee(id, patch) {
        set({ employees: get().employees.map((e) => (e.id === id ? { ...e, ...patch } : e)) })
      },
      removeEmployee(id) {
        set({ employees: get().employees.filter((e) => e.id !== id) })
      },
      setFilters(patch) {
        set({ filters: { ...get().filters, ...patch } })
      },
      resetFilters() {
        set({ filters: EMPTY_FILTERS })
      },
    }),
    { name: 'hr-people', partialize: (s) => ({ employees: s.employees, departments: s.departments, filters: s.filters }) }
  )
)
