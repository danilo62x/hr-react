import { useTranslation } from 'react-i18next'
import { usePeopleStore } from '@/stores/people'
import { departmentName } from '@/data/query'
import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'
import { EmployeeStatusPill } from './StatusPill'
import type { Employee } from '@/data/types'

interface Props {
  employee: Employee
  onClick?: () => void
}

export default function EmployeeCard({ employee, onClick }: Props) {
  const { t } = useTranslation()
  const departments = usePeopleStore((s) => s.departments)

  return (
    <button
      type="button"
      onClick={onClick}
      className="surface-card flex w-full flex-col items-center rounded-2xl border p-5 text-center shadow-theme-xs transition hover:shadow-theme-md"
    >
      <Avatar src={employee.avatar} name={employee.name} size="xl" status={employee.status === 'active' ? 'online' : undefined} />
      <p className="mt-3 text-sm font-semibold text-heading">{employee.name}</p>
      <p className="text-xs text-muted">{employee.role}</p>
      <div className="mt-3">
        <EmployeeStatusPill status={employee.status} />
      </div>
      <div className="mt-4 flex w-full items-center justify-center gap-2 border-t border-themed pt-3 text-xs text-muted">
        <IconBase name="briefcase" size={13} />
        {departmentName(departments, employee.departmentId)}
      </div>
      <span className="sr-only">{t('employees.viewProfile')}</span>
    </button>
  )
}
