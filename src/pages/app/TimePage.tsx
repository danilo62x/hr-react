import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useTimeStore } from '@/stores/time'
import { timeEntriesByPeriod } from '@/data/query'
import PageHeader from '@/components/app/PageHeader'
import KpiCard from '@/components/ui/KpiCard'
import EmptyState from '@/components/ui/EmptyState'
import TimeEntryRow from '@/components/hr/TimeEntryRow'

export default function TimePage() {
  const { t } = useTranslation()
  usePageTitle(t('time.title'))
  const entries = useTimeStore((s) => s.entries)
  const period = useTimeStore((s) => s.period)
  const setPeriod = useTimeStore((s) => s.setPeriod)

  const rows = useMemo(() => timeEntriesByPeriod(entries, period.from, period.to), [entries, period])

  const summary = useMemo(() => {
    const present = rows.filter((e) => e.status === 'present' || e.status === 'remote').length
    const late = rows.filter((e) => e.status === 'late').length
    const absent = rows.filter((e) => e.status === 'absent').length
    const balance = rows.reduce((s, e) => s + (e.balance ?? 0), 0)
    return { present, late, absent, balance: Math.round(balance * 10) / 10 }
  }, [rows])

  const inputCls = 'h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card'

  return (
    <>
      <PageHeader
        title={t('time.title')}
        subtitle={t('time.subtitle')}
        action={
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-1.5 text-xs text-muted">
              {t('time.from')}
              <input type="date" value={period.from} onChange={(e) => setPeriod(e.target.value, period.to)} className={inputCls} />
            </label>
            <label className="flex items-center gap-1.5 text-xs text-muted">
              {t('time.to')}
              <input type="date" value={period.to} onChange={(e) => setPeriod(period.from, e.target.value)} className={inputCls} />
            </label>
          </div>
        }
      />

      <div className="mb-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard title={t('time.summary.present')} value={summary.present} icon="check-circle" accent="success" />
        <KpiCard title={t('time.summary.late')} value={summary.late} icon="clock" accent="warning" />
        <KpiCard title={t('time.summary.absent')} value={summary.absent} icon="x-circle" accent="error" />
        <KpiCard title={t('time.summary.balance')} value={`${summary.balance}h`} icon="trending-up" accent="brand" />
      </div>

      {rows.length === 0 ? (
        <EmptyState icon="clock" title={t('time.empty')} />
      ) : (
        <div className="surface-card overflow-hidden rounded-xl border">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-themed text-muted">
                  <th className="px-5 py-3 font-medium">{t('time.columns.employee')}</th>
                  <th className="px-5 py-3 font-medium">{t('time.columns.date')}</th>
                  <th className="px-5 py-3 font-medium">{t('time.columns.clockIn')}</th>
                  <th className="px-5 py-3 font-medium">{t('time.columns.clockOut')}</th>
                  <th className="px-5 py-3 font-medium">{t('time.columns.late')}</th>
                  <th className="px-5 py-3 font-medium">{t('time.columns.balance')}</th>
                  <th className="px-5 py-3 font-medium">{t('time.columns.status')}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((e) => (
                  <TimeEntryRow key={e.id} entry={e} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  )
}
