import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useTimeStore } from '@/stores/time'
import { usePeopleStore } from '@/stores/people'
import { employeeById } from '@/data/query'
import { formatDate } from '@/lib/format'
import type { LeaveType } from '@/data/types'
import PageHeader from '@/components/app/PageHeader'
import Tabs from '@/components/ui/Tabs'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import EmptyState from '@/components/ui/EmptyState'
import LeaveRequestRow from '@/components/hr/LeaveRequestRow'

const TYPE_COLOR: Record<LeaveType, 'brand' | 'warning' | 'error' | 'success' | 'gray'> = {
  vacation: 'brand',
  sick: 'error',
  personal: 'warning',
  maternity: 'success',
  remote: 'gray',
}

export default function LeavePage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('leave.title'))
  const requests = useTimeStore((s) => s.requests)
  const employees = usePeopleStore((s) => s.employees)
  const [tab, setTab] = useState(0)

  const sorted = useMemo(
    () => [...requests].sort((a, b) => (a.status === 'pending' ? -1 : 1) - (b.status === 'pending' ? -1 : 1)),
    [requests]
  )
  const upcoming = useMemo(
    () => requests.filter((r) => r.status === 'approved').sort((a, b) => a.from.localeCompare(b.from)),
    [requests]
  )

  const tableTab = (
    <div className="surface-card overflow-hidden rounded-xl border">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-themed text-muted">
              <th className="px-5 py-3 font-medium">{t('leave.columns.employee')}</th>
              <th className="px-5 py-3 font-medium">{t('leave.columns.type')}</th>
              <th className="px-5 py-3 font-medium">{t('leave.columns.period')}</th>
              <th className="px-5 py-3 font-medium">{t('leave.columns.days')}</th>
              <th className="px-5 py-3 font-medium">{t('leave.columns.status')}</th>
              <th className="px-5 py-3 text-right font-medium">{t('leave.columns.actions')}</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => (
              <LeaveRequestRow key={r.id} request={r} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )

  const calendarTab =
    upcoming.length === 0 ? (
      <EmptyState icon="calendar" title={t('leave.empty')} />
    ) : (
      <div className="surface-card rounded-xl border p-5">
        <ul className="space-y-3">
          {upcoming.map((r) => {
            const emp = employeeById(employees, r.employeeId)
            return (
              <li key={r.id} className="flex items-center gap-4 rounded-xl border border-themed p-4">
                <Avatar src={emp?.avatar} name={emp?.name} size="sm" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-heading">{emp?.name}</p>
                  <p className="text-xs text-muted">
                    {formatDate(r.from, i18n.language)} → {formatDate(r.to, i18n.language)} · {t('leave.daysCount', { count: r.days })}
                  </p>
                </div>
                <Badge color={TYPE_COLOR[r.type]}>{t(`leave.types.${r.type}`)}</Badge>
              </li>
            )
          })}
        </ul>
      </div>
    )

  return (
    <>
      <PageHeader title={t('leave.title')} subtitle={t('leave.subtitle')} />
      <div className="surface-card rounded-2xl border p-6">
        <Tabs
          value={tab}
          onChange={setTab}
          tabs={[
            { label: t('leave.pendingTab'), icon: 'calendar-check', content: tableTab },
            { label: t('leave.calendarTab'), icon: 'calendar', content: calendarTab },
          ]}
        />
      </div>
    </>
  )
}
