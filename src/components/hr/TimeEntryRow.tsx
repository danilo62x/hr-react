import { useTranslation } from 'react-i18next'
import { usePeopleStore } from '@/stores/people'
import { employeeById } from '@/data/query'
import { formatDayMonth } from '@/lib/format'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import type { TimeEntry, TimeStatus } from '@/data/types'

const STATUS_COLOR: Record<TimeStatus, 'success' | 'warning' | 'error' | 'brand'> = {
  present: 'success',
  late: 'warning',
  absent: 'error',
  remote: 'brand',
}

export default function TimeEntryRow({ entry }: { entry: TimeEntry }) {
  const { t, i18n } = useTranslation()
  const employees = usePeopleStore((s) => s.employees)
  const emp = employeeById(employees, entry.employeeId)

  return (
    <tr className="border-b border-themed last:border-0 hover:bg-gray-50 dark:hover:bg-white/5">
      <td className="px-5 py-3">
        <div className="flex items-center gap-3">
          <Avatar src={emp?.avatar} name={emp?.name} size="sm" />
          <span className="text-sm font-medium text-heading">{emp?.name ?? '—'}</span>
        </div>
      </td>
      <td className="px-5 py-3 text-sm text-muted">{formatDayMonth(entry.date, i18n.language)}</td>
      <td className="px-5 py-3 text-sm text-body">{entry.clockIn ?? '—'}</td>
      <td className="px-5 py-3 text-sm text-body">{entry.clockOut ?? '—'}</td>
      <td className="px-5 py-3 text-sm text-body">
        {entry.lateMinutes > 0 ? (
          <span className="text-warning-600">{t('time.lateBy', { min: entry.lateMinutes })}</span>
        ) : (
          '—'
        )}
      </td>
      <td className={`px-5 py-3 text-sm font-medium ${entry.balance < 0 ? 'text-error-600' : 'text-success-600'}`}>
        {entry.balance > 0 ? '+' : ''}
        {entry.balance}h
      </td>
      <td className="px-5 py-3">
        <Badge color={STATUS_COLOR[entry.status]} dot>
          {t(`time.statuses.${entry.status}`)}
        </Badge>
      </td>
    </tr>
  )
}
