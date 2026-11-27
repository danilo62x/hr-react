import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useRecruitStore } from '@/stores/recruit'
import { useUiStore } from '@/stores/ui'
import { PIPELINE_STAGES, getStage } from '@/data/stages'
import { candidatesByStage, jobTitle } from '@/data/query'
import { formatDate } from '@/lib/format'
import type { Candidate, StageId } from '@/data/types'
import PageHeader from '@/components/app/PageHeader'
import CandidateCard from '@/components/hr/CandidateCard'
import ModalBase from '@/components/ui/ModalBase'
import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'
import Badge from '@/components/ui/Badge'

export default function RecruitmentPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('ats.title'))
  const candidates = useRecruitStore((s) => s.candidates)
  const jobs = useRecruitStore((s) => s.jobs)
  const jobFilter = useRecruitStore((s) => s.jobFilter)
  const setJobFilter = useRecruitStore((s) => s.setJobFilter)
  const moveStage = useRecruitStore((s) => s.moveStage)
  const notify = useUiStore((s) => s.notifySuccess)

  const [dragId, setDragId] = useState<number | null>(null)
  const [overStage, setOverStage] = useState<StageId | null>(null)
  const [active, setActive] = useState<Candidate | null>(null)

  const grouped = useMemo(() => candidatesByStage(candidates, jobFilter), [candidates, jobFilter])

  function handleDragStart(e: React.DragEvent, id: number) {
    setDragId(id)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', String(id))
  }
  function move(id: number, stage: StageId) {
    const cand = candidates.find((c) => c.id === id)
    if (cand && cand.stage !== stage) {
      moveStage(id, stage)
      notify(t('ats.moved', { stage: t(`stages.${getStage(stage).nameKey}`) }))
    }
  }
  function handleDrop(stage: StageId) {
    if (dragId != null) move(dragId, stage)
    setDragId(null)
    setOverStage(null)
  }

  return (
    <>
      <PageHeader
        title={t('ats.title')}
        subtitle={t('ats.subtitle')}
        action={
          <select
            value={jobFilter}
            onChange={(e) => setJobFilter(e.target.value ? Number(e.target.value) : '')}
            className="h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card"
          >
            <option value="">{t('ats.allJobs')}</option>
            {jobs.map((j) => (
              <option key={j.id} value={j.id}>{j.title}</option>
            ))}
          </select>
        }
      />

      <div className="flex gap-4 overflow-x-auto pb-4">
        {PIPELINE_STAGES.map((stage) => {
          const list = grouped[stage.id] ?? []
          const isOver = overStage === stage.id
          return (
            <div
              key={stage.id}
              onDragOver={(e) => {
                e.preventDefault()
                e.dataTransfer.dropEffect = 'move'
                if (overStage !== stage.id) setOverStage(stage.id)
              }}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) setOverStage(null)
              }}
              onDrop={() => handleDrop(stage.id)}
              className={`flex w-72 shrink-0 flex-col rounded-2xl border p-3 transition ${
                isOver ? 'border-brand-400 bg-brand-50/60 dark:bg-brand-500/10' : 'border-themed bg-card-bg surface-card'
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: stage.color }} />
                  <span className="text-sm font-semibold text-heading">{t(`stages.${stage.nameKey}`)}</span>
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-muted dark:bg-gray-800">
                    {list.length}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto no-scrollbar" style={{ minHeight: 80 }}>
                {list.map((cand) => (
                  <CandidateCard
                    key={cand.id}
                    candidate={cand}
                    dragging={dragId === cand.id}
                    onDragStart={handleDragStart}
                    onDragEnd={() => {
                      setDragId(null)
                      setOverStage(null)
                    }}
                    onClick={() => setActive(cand)}
                  />
                ))}
                {list.length === 0 && (
                  <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-themed py-6 text-xs text-muted">
                    {t('ats.dropHere')}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <ModalBase open={active !== null} onClose={() => setActive(null)} title={t('ats.candidate.title')} size="md">
        {active && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <Avatar src={active.avatar} name={active.name} size="lg" />
              <div>
                <p className="text-base font-semibold text-heading">{active.name}</p>
                <p className="text-sm text-muted">{active.email}</p>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div><dt className="text-xs text-muted">{t('ats.candidate.appliedFor')}</dt><dd className="font-medium text-heading">{jobTitle(jobs, active.jobId)}</dd></div>
              <div><dt className="text-xs text-muted">{t('ats.candidate.source')}</dt><dd className="font-medium text-heading">{active.source}</dd></div>
              <div><dt className="text-xs text-muted">{t('ats.candidate.appliedAt')}</dt><dd className="font-medium text-heading">{formatDate(active.appliedAt, i18n.language)}</dd></div>
              <div>
                <dt className="text-xs text-muted">{t('ats.candidate.rating')}</dt>
                <dd className="mt-0.5 flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <IconBase key={i} name="star" size={14} className={i < active.rating ? 'text-warning-500' : 'text-gray-300 dark:text-gray-600'} />
                  ))}
                </dd>
              </div>
            </dl>

            <div>
              <p className="text-xs text-muted">{t('ats.candidate.resume')}</p>
              <p className="mt-1 rounded-lg border border-themed p-3 text-sm text-body">{active.resume}</p>
            </div>

            <div>
              <p className="mb-2 text-xs text-muted">{t('ats.moveTo')}</p>
              <div className="flex flex-wrap gap-2">
                {PIPELINE_STAGES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    disabled={s.id === active.stage}
                    onClick={() => {
                      move(active.id, s.id)
                      setActive({ ...active, stage: s.id })
                    }}
                    className="disabled:opacity-40"
                  >
                    <Badge color={s.id === active.stage ? 'brand' : 'gray'} dot>
                      {t(`stages.${s.nameKey}`)}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </ModalBase>
    </>
  )
}
