import { useTranslation } from 'react-i18next'
import { useRecruitStore } from '@/stores/recruit'
import { jobTitle } from '@/data/query'
import { formatDate } from '@/lib/format'
import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'
import type { Candidate } from '@/data/types'

interface Props {
  candidate: Candidate
  onDragStart: (e: React.DragEvent, id: number) => void
  onDragEnd: () => void
  onClick?: () => void
  dragging?: boolean
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating}/5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <IconBase
          key={i}
          name="star"
          size={12}
          className={i < rating ? 'text-warning-500' : 'text-gray-300 dark:text-gray-600'}
        />
      ))}
    </span>
  )
}

export default function CandidateCard({ candidate, onDragStart, onDragEnd, onClick, dragging }: Props) {
  const { t, i18n } = useTranslation()
  const jobs = useRecruitStore((s) => s.jobs)

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, candidate.id)}
      onDragEnd={onDragEnd}
      onClick={onClick}
      className={`surface-card cursor-grab rounded-xl border p-3 shadow-theme-xs transition active:cursor-grabbing hover:shadow-theme-md ${
        dragging ? 'opacity-40' : ''
      }`}
    >
      <div className="flex items-center gap-2.5">
        <Avatar src={candidate.avatar} name={candidate.name} size="sm" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-heading">{candidate.name}</p>
          <p className="truncate text-xs text-muted">{jobTitle(jobs, candidate.jobId)}</p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-themed pt-3">
        <Stars rating={candidate.rating} />
        <span className="flex items-center gap-1 text-xs text-muted">
          <IconBase name="clock" size={12} />
          {formatDate(candidate.appliedAt, i18n.language)}
        </span>
      </div>
      <span className="sr-only">{t('ats.dragHint')}</span>
    </div>
  )
}
