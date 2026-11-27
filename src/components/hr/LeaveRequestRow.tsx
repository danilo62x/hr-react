import { useTranslation } from 'react-i18next'
import { usePeopleStore } from '@/stores/people'
import { useTimeStore } from '@/stores/time'
import { useUiStore } from '@/stores/ui'
import { employeeById } from '@/data/query'
import { formatDate } from '@/lib/format'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import IconBase from '@/components/ui/IconBase'
import { LeaveStatusPill } from './StatusPill'
import type { LeaveRequest, LeaveType } from '@/data/types'

const TYPE_COLOR: Record<LeaveType, 'brand' | 'warning' | 'error' | 'success' | 'gray'> = {
  vacation: 'brand',
  sick: 'error',
  personal: 'warning',
  maternity: 'success',
  remote: 'gray',
}

export default function LeaveRequestRow({ request }: { request: LeaveRequest }) {
  const { t, i18n } = useTranslation()
  const employees = usePeopleStore((s) => s.employees)
  const approve = useTimeStore((s) => s.approve)
  const reject = useTimeStore((s) => s.reject)
  const notify = useUiStore((s) => s.notify)
  const emp = employeeById(employees, request.employeeId)

  return (
    <tr className="border-b border-themed last:border-0 hover:bg-gray-50 dark:hover:bg-white/5">
      <td className="px-5 py-3">
        <div className="flex items-center gap-3">
          <Avatar src={emp?.avatar} name={emp?.name} size="sm" />
          <span className="text-sm font-medium text-heading">{emp?.name ?? '—'}</span>
        </div>
      </td>
      <td className="px-5 py-3">
        <Badge color={TYPE_COLOR[request.type]}>{t(`leave.types.${request.type}`)}</Badge>
      </td>
      <td className="px-5 py-3 text-sm text-muted">
        {formatDate(request.from, i18n.language)} → {formatDate(request.to, i18n.language)}
      </td>
      <td className="px-5 py-3 text-sm text-body">{t('leave.daysCount', { count: request.days })}</td>
      <td className="px-5 py-3">
        <LeaveStatusPill status={request.status} />
      </td>
      <td className="px-5 py-3">
        {request.status === 'pending' ? (
          <div className="flex justify-end gap-1">
            <button
              type="button"
              onClick={() => { approve(request.id); notify(t('leave.approved'), 'success') }}
              className="rounded-md p-1.5 text-success-600 hover:bg-success-50 dark:hover:bg-success-500/10"
              aria-label={t('leave.approve')}
              title={t('leave.approve')}
            >
              <IconBase name="check" size={16} />
            </button>
            <button
              type="button"
              onClick={() => { reject(request.id); notify(t('leave.rejected'), 'warning') }}
              className="rounded-md p-1.5 text-error-600 hover:bg-error-50 dark:hover:bg-error-500/10"
              aria-label={t('leave.reject')}
              title={t('leave.reject')}
            >
              <IconBase name="x" size={16} />
            </button>
          </div>
        ) : (
          <span className="block text-right text-xs text-muted">{t('leave.resolved')}</span>
        )}
      </td>
    </tr>
  )
}
