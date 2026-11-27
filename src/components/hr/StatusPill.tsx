import { useTranslation } from 'react-i18next'
import Badge from '@/components/ui/Badge'
import type { EmployeeStatus, JobStatus, LeaveStatus } from '@/data/types'

type Color = 'brand' | 'success' | 'warning' | 'error' | 'gray'

const EMPLOYEE_COLOR: Record<EmployeeStatus, Color> = {
  active: 'success',
  vacation: 'brand',
  leave: 'warning',
  terminated: 'gray',
}

const LEAVE_COLOR: Record<LeaveStatus, Color> = {
  pending: 'warning',
  approved: 'success',
  rejected: 'error',
}

const JOB_COLOR: Record<JobStatus, Color> = {
  open: 'success',
  paused: 'warning',
  closed: 'gray',
}

export function EmployeeStatusPill({ status }: { status: EmployeeStatus }) {
  const { t } = useTranslation()
  return (
    <Badge color={EMPLOYEE_COLOR[status]} dot>
      {t(`employees.statuses.${status}`)}
    </Badge>
  )
}

export function LeaveStatusPill({ status }: { status: LeaveStatus }) {
  const { t } = useTranslation()
  return (
    <Badge color={LEAVE_COLOR[status]} dot>
      {t(`leave.statuses.${status}`)}
    </Badge>
  )
}

export function JobStatusPill({ status }: { status: JobStatus }) {
  const { t } = useTranslation()
  return (
    <Badge color={JOB_COLOR[status]} dot>
      {t(`jobs.statuses.${status}`)}
    </Badge>
  )
}
