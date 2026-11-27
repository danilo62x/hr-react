import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useRecruitStore } from '@/stores/recruit'
import { usePeopleStore } from '@/stores/people'
import { filterJobs } from '@/data/query'
import type { WorkMode } from '@/data/types'
import IconBase from '@/components/ui/IconBase'
import EmptyState from '@/components/ui/EmptyState'
import JobCard from '@/components/hr/JobCard'

export default function JobsPage() {
  const { t } = useTranslation()
  usePageTitle(t('jobs.title'))
  const jobs = useRecruitStore((s) => s.jobs)
  const departments = usePeopleStore((s) => s.departments)

  const [query, setQuery] = useState('')
  const [dept, setDept] = useState<number | ''>('')
  const [mode, setMode] = useState('')

  const rows = useMemo(
    () => filterJobs(jobs, { query, departmentId: dept, mode }).filter((j) => j.status !== 'closed'),
    [jobs, query, dept, mode]
  )

  const selectCls = 'h-11 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card'

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-heading sm:text-4xl">{t('jobs.title')}</h1>
        <p className="mt-3 text-muted">{t('jobs.subtitle')}</p>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <IconBase name="search" size={18} />
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('jobs.search')}
            className="h-11 w-full rounded-lg border border-themed bg-card-bg pl-10 pr-3 text-sm text-body focus-ring surface-card"
          />
        </div>
        <select value={dept} onChange={(e) => setDept(e.target.value ? Number(e.target.value) : '')} className={selectCls}>
          <option value="">{t('jobs.filters.allDepartments')}</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
        <select value={mode} onChange={(e) => setMode(e.target.value)} className={selectCls}>
          <option value="">{t('jobs.filters.allModes')}</option>
          {(['remote', 'hybrid', 'onsite'] as WorkMode[]).map((m) => (
            <option key={m} value={m}>{t(`jobs.modes.${m}`)}</option>
          ))}
        </select>
      </div>

      {rows.length === 0 ? (
        <EmptyState icon="briefcase" title={t('jobs.empty')} />
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rows.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  )
}
