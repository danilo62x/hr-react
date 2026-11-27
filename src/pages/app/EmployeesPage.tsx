import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { ColumnDef } from '@tanstack/react-table'
import { usePageTitle } from '@/hooks/usePageTitle'
import { usePeopleStore } from '@/stores/people'
import { useUiStore } from '@/stores/ui'
import { filterEmployees, departmentName, managerName } from '@/data/query'
import { formatCurrency, formatDate, tenure } from '@/lib/format'
import type { Employee, EmployeeStatus, ContractType } from '@/data/types'
import PageHeader from '@/components/app/PageHeader'
import DataTable from '@/components/ui/DataTable'
import Avatar from '@/components/ui/Avatar'
import Drawer from '@/components/ui/Drawer'
import IconBase from '@/components/ui/IconBase'
import { EmployeeStatusPill } from '@/components/hr/StatusPill'
import EmployeeCard from '@/components/hr/EmployeeCard'

export default function EmployeesPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('employees.title'))
  const lang = i18n.language
  const employees = usePeopleStore((s) => s.employees)
  const departments = usePeopleStore((s) => s.departments)
  const filters = usePeopleStore((s) => s.filters)
  const setFilters = usePeopleStore((s) => s.setFilters)
  const removeEmployee = usePeopleStore((s) => s.removeEmployee)
  const notify = useUiStore((s) => s.notifySuccess)

  const [view, setView] = useState<'table' | 'grid'>('table')
  const [selected, setSelected] = useState<Employee | null>(null)

  const rows = useMemo(() => filterEmployees(employees, filters), [employees, filters])

  const columns = useMemo<ColumnDef<Employee, any>[]>(
    () => [
      {
        accessorKey: 'name',
        header: t('employees.columns.name'),
        cell: ({ row }) => {
          const e = row.original
          return (
            <button type="button" onClick={() => setSelected(e)} className="flex items-center gap-3 text-left">
              <Avatar src={e.avatar} name={e.name} size="sm" />
              <div>
                <p className="font-medium text-heading hover:text-brand-600">{e.name}</p>
                <p className="text-xs text-muted">{e.role}</p>
              </div>
            </button>
          )
        },
      },
      {
        accessorKey: 'departmentId',
        header: t('employees.columns.department'),
        cell: ({ row }) => <span className="text-muted">{departmentName(departments, row.original.departmentId)}</span>,
      },
      {
        accessorKey: 'admission',
        header: t('employees.columns.admission'),
        cell: ({ row }) => <span className="text-muted">{formatDate(row.original.admission, lang)}</span>,
      },
      {
        accessorKey: 'salary',
        header: t('employees.columns.salary'),
        cell: ({ row }) => <span className="font-medium text-heading">{formatCurrency(row.original.salary, lang)}</span>,
      },
      {
        accessorKey: 'status',
        header: t('employees.columns.status'),
        cell: ({ row }) => <EmployeeStatusPill status={row.original.status} />,
      },
      {
        id: 'actions',
        header: '',
        cell: ({ row }) => (
          <div className="flex justify-end gap-1">
            <button
              type="button"
              onClick={() => setSelected(row.original)}
              className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-800"
              aria-label={t('employees.viewProfile')}
            >
              <IconBase name="eye" size={16} />
            </button>
            <button
              type="button"
              onClick={() => { removeEmployee(row.original.id); notify(t('employees.removed')) }}
              className="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/10"
              aria-label={t('common.delete')}
            >
              <IconBase name="trash" size={16} />
            </button>
          </div>
        ),
      },
    ],
    [t, departments, lang, removeEmployee, notify]
  )

  const selectCls = 'h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card'

  return (
    <>
      <PageHeader
        title={t('employees.title')}
        subtitle={t('employees.subtitle')}
        action={
          <div className="flex items-center gap-1 rounded-lg border border-themed p-1">
            <button
              type="button"
              onClick={() => setView('table')}
              className={`flex h-8 w-8 items-center justify-center rounded-md ${view === 'table' ? 'bg-brand-500 text-white' : 'text-muted'}`}
              aria-label={t('employees.viewTable')}
            >
              <IconBase name="bar-chart" size={16} />
            </button>
            <button
              type="button"
              onClick={() => setView('grid')}
              className={`flex h-8 w-8 items-center justify-center rounded-md ${view === 'grid' ? 'bg-brand-500 text-white' : 'text-muted'}`}
              aria-label={t('employees.viewGrid')}
            >
              <IconBase name="grid" size={16} />
            </button>
          </div>
        }
      />

      <div className="mb-4 flex flex-wrap gap-3">
        <select
          value={filters.departmentId ?? ''}
          onChange={(e) => setFilters({ departmentId: e.target.value ? Number(e.target.value) : '' })}
          className={selectCls}
        >
          <option value="">{t('employees.filters.allDepartments')}</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
        <select value={filters.status ?? ''} onChange={(e) => setFilters({ status: e.target.value })} className={selectCls}>
          <option value="">{t('employees.filters.allStatuses')}</option>
          {(['active', 'vacation', 'leave', 'terminated'] as EmployeeStatus[]).map((s) => (
            <option key={s} value={s}>{t(`employees.statuses.${s}`)}</option>
          ))}
        </select>
        <select value={filters.contract ?? ''} onChange={(e) => setFilters({ contract: e.target.value })} className={selectCls}>
          <option value="">{t('employees.filters.allContracts')}</option>
          {(['clt', 'pj', 'intern'] as ContractType[]).map((c) => (
            <option key={c} value={c}>{t(`employees.contracts.${c}`)}</option>
          ))}
        </select>
      </div>

      {view === 'table' ? (
        <DataTable columns={columns} data={rows} pageSize={8} />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {rows.map((e) => (
            <EmployeeCard key={e.id} employee={e} onClick={() => setSelected(e)} />
          ))}
        </div>
      )}

      <Drawer
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={t('employees.profile.title')}
      >
        {selected && (
          <div className="space-y-6">
            <div className="flex flex-col items-center text-center">
              <Avatar src={selected.avatar} name={selected.name} size="xl" />
              <p className="mt-3 text-lg font-semibold text-heading">{selected.name}</p>
              <p className="text-sm text-muted">{selected.role}</p>
              <div className="mt-3">
                <EmployeeStatusPill status={selected.status} />
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">{t('employees.profile.contact')}</h4>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-body"><IconBase name="mail" size={15} className="text-muted" /> {selected.email}</div>
                <div className="flex items-center gap-2 text-body"><IconBase name="phone" size={15} className="text-muted" /> {selected.phone}</div>
                <div className="flex items-center gap-2 text-body"><IconBase name="map-pin" size={15} className="text-muted" /> {selected.location}</div>
              </dl>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">{t('employees.profile.job')}</h4>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div><dt className="text-xs text-muted">{t('employees.columns.department')}</dt><dd className="font-medium text-heading">{departmentName(departments, selected.departmentId)}</dd></div>
                <div><dt className="text-xs text-muted">{t('employees.columns.manager')}</dt><dd className="font-medium text-heading">{managerName(employees, selected.managerId)}</dd></div>
                <div><dt className="text-xs text-muted">{t('employees.columns.admission')}</dt><dd className="font-medium text-heading">{formatDate(selected.admission, lang)}</dd></div>
                <div><dt className="text-xs text-muted">{t('employees.profile.tenure')}</dt><dd className="font-medium text-heading">{tenure(selected.admission, lang)}</dd></div>
                <div><dt className="text-xs text-muted">{t('employees.columns.contract')}</dt><dd className="font-medium text-heading">{t(`employees.contracts.${selected.contract}`)}</dd></div>
                <div><dt className="text-xs text-muted">{t('employees.columns.salary')}</dt><dd className="font-medium text-heading">{formatCurrency(selected.salary, lang)}</dd></div>
              </dl>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">{t('employees.profile.documents')}</h4>
              <ul className="mt-3 space-y-2">
                {['doc1', 'doc2', 'doc3'].map((d) => (
                  <li key={d} className="flex items-center gap-2 rounded-lg border border-themed p-2.5 text-sm text-body">
                    <IconBase name="file-text" size={16} className="text-brand-500" />
                    <span className="flex-1">{t(`employees.profile.${d}`)}</span>
                    <IconBase name="download" size={15} className="text-muted" />
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">{t('employees.profile.history')}</h4>
              <ol className="mt-3 space-y-3 border-l border-themed pl-4">
                {['event1', 'event2', 'event3'].map((e) => (
                  <li key={e} className="relative text-sm text-body">
                    <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-brand-500" />
                    {t(`employees.profile.${e}`)}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </Drawer>
    </>
  )
}
