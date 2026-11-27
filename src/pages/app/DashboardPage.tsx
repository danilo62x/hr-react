import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { ApexOptions } from 'apexcharts'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { usePeopleStore } from '@/stores/people'
import { useTimeStore } from '@/stores/time'
import { usePayrollStore } from '@/stores/payroll'
import {
  computeMetrics,
  headByDepartment,
  hiresVsTerminations,
  headcountSeries,
  birthdays,
  pendingRequests,
  employeeById,
} from '@/data/query'
import { formatCurrency, formatCompact } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader'
import KpiCard from '@/components/ui/KpiCard'
import ApexChart from '@/components/ui/ApexChart'
import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'
import { LeaveStatusPill } from '@/components/hr/StatusPill'

export default function DashboardPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('dashboard.title'))
  const lang = i18n.language
  const user = useAuthStore((s) => s.user)
  const employees = usePeopleStore((s) => s.employees)
  const departments = usePeopleStore((s) => s.departments)
  const entries = useTimeStore((s) => s.entries)
  const requests = useTimeStore((s) => s.requests)
  const payslips = usePayrollStore((s) => s.payslips)
  const period = usePayrollStore((s) => s.period)

  const m = computeMetrics(employees, entries, payslips, period)
  const byDept = headByDepartment(employees, departments)
  const hires = hiresVsTerminations()
  const head = headcountSeries()
  const bdays = birthdays(employees, 5) // June (mock "current" month)
  const pending = pendingRequests(requests).slice(0, 5)

  const headOptions: ApexOptions = {
    chart: { type: 'area' },
    xaxis: { categories: head.categories },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
    colors: ['#465fff'],
  }

  const deptOptions: ApexOptions = {
    labels: byDept.map((d) => d.department.name),
    colors: byDept.map((d) => d.department.color),
    legend: { position: 'bottom' },
    plotOptions: { pie: { donut: { size: '68%' } } },
  }

  const hiresOptions: ApexOptions = {
    chart: { type: 'bar' },
    plotOptions: { bar: { columnWidth: '45%', borderRadius: 3 } },
    xaxis: { categories: hires.categories },
    legend: { show: true, position: 'top' },
    colors: ['#12b76a', '#f04438'],
  }

  return (
    <>
      <PageHeader title={t('dashboard.title')} subtitle={t('dashboard.welcome', { name: user?.name ?? '' })} />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard title={t('dashboard.kpis.headcount')} value={m.headcount} icon="users" accent="brand" trend="up" trendValue="4%" />
        <KpiCard title={t('dashboard.kpis.turnover')} value={`${m.turnover}%`} icon="trending-down" accent="success" trend="down" trendValue="1.2%" />
        <KpiCard title={t('dashboard.kpis.absenteeism')} value={`${m.absenteeism}%`} icon="calendar-check" accent="warning" />
        <KpiCard title={t('dashboard.kpis.payroll')} value={formatCurrency(m.payrollCost, lang)} icon="file-text" accent="info" trend="up" trendValue="3%" />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="surface-card rounded-2xl border p-5 xl:col-span-2">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.headcountTitle')}</h3>
          <div className="mt-4">
            <ApexChart type="area" height={300} series={[{ name: t('dashboard.kpis.headcount'), data: head.values }]} options={headOptions} />
          </div>
        </div>

        <div className="surface-card rounded-2xl border p-5">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.departmentTitle')}</h3>
          <div className="mt-4">
            <ApexChart type="donut" height={300} series={byDept.map((d) => d.count)} options={deptOptions} />
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="surface-card rounded-2xl border p-5 xl:col-span-2">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.hiresTitle')}</h3>
          <div className="mt-4">
            <ApexChart
              type="bar"
              height={300}
              series={[
                { name: t('dashboard.hires'), data: hires.hires },
                { name: t('dashboard.terminations'), data: hires.terminations },
              ]}
              options={hiresOptions}
            />
          </div>
        </div>

        <div className="surface-card rounded-2xl border p-5">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.birthdaysTitle')}</h3>
          {bdays.length === 0 ? (
            <p className="mt-6 text-center text-sm text-muted">{t('dashboard.noBirthdays')}</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {bdays.map((e) => (
                <li key={e.id} className="flex items-center gap-3">
                  <Avatar src={e.avatar} name={e.name} size="sm" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-heading">{e.name}</p>
                    <p className="text-xs text-muted">{e.role}</p>
                  </div>
                  <span className="flex items-center gap-1 text-xs text-muted">
                    <IconBase name="gift" size={14} className="text-brand-500" />
                    {new Date(e.birthday).getDate()}/06
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-5 surface-card rounded-2xl border p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.pendingTitle')}</h3>
          <Link to="/app/ferias" className="text-sm font-medium text-brand-600 hover:text-brand-700">{t('common.viewAll')}</Link>
        </div>
        {pending.length === 0 ? (
          <p className="mt-6 text-center text-sm text-muted">{t('dashboard.noPending')}</p>
        ) : (
          <ul className="mt-4 divide-y divide-themed">
            {pending.map((r) => {
              const emp = employeeById(employees, r.employeeId)
              return (
                <li key={r.id} className="flex items-center gap-3 py-3">
                  <Avatar src={emp?.avatar} name={emp?.name} size="sm" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-heading">{emp?.name}</p>
                    <p className="text-xs text-muted">{t(`leave.types.${r.type}`)} · {t('leave.daysCount', { count: r.days })}</p>
                  </div>
                  <LeaveStatusPill status={r.status} />
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </>
  )
}
