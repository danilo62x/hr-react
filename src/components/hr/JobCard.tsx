import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePeopleStore } from '@/stores/people'
import { useRecruitStore } from '@/stores/recruit'
import { candidateCount, departmentName } from '@/data/query'
import { formatCurrency } from '@/lib/format'
import IconBase from '@/components/ui/IconBase'
import Badge from '@/components/ui/Badge'
import { JobStatusPill } from './StatusPill'
import type { Job } from '@/data/types'

interface Props {
  job: Job
  /** show the apply CTA (public careers) instead of candidate count (ATS) */
  variant?: 'public' | 'admin'
}

export default function JobCard({ job, variant = 'public' }: Props) {
  const { t, i18n } = useTranslation()
  const departments = usePeopleStore((s) => s.departments)
  const candidates = useRecruitStore((s) => s.candidates)

  return (
    <div className="surface-card flex flex-col rounded-2xl border p-5 transition hover:shadow-theme-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-heading">{job.title}</h3>
          <p className="mt-1 text-xs text-muted">{departmentName(departments, job.departmentId)}</p>
        </div>
        <JobStatusPill status={job.status} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge color="gray" icon="map-pin">{job.location}</Badge>
        <Badge color="gray" icon="briefcase">{t(`jobs.modes.${job.mode}`)}</Badge>
        <Badge color="gray">{t(`jobs.levels.${job.level}`)}</Badge>
      </div>

      <p className="mt-4 line-clamp-2 text-sm text-muted">{job.summary}</p>

      <p className="mt-4 text-sm font-semibold text-brand-600 dark:text-brand-400">
        {formatCurrency(job.salaryFrom, i18n.language)} – {formatCurrency(job.salaryTo, i18n.language)}
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-themed pt-4">
        {variant === 'public' ? (
          <>
            <span className="text-xs text-muted">{t('jobs.openings', { count: job.openings })}</span>
            <Link
              to={`/vagas/${job.slug}`}
              className="flex items-center gap-1.5 rounded-lg bg-brand-500 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-brand-600"
            >
              {t('jobs.viewJob')} <IconBase name="arrow-right" size={14} />
            </Link>
          </>
        ) : (
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <IconBase name="users" size={14} />
            {t('jobs.candidates', { count: candidateCount(candidates, job.id) })}
          </span>
        )}
      </div>
    </div>
  )
}
