import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { usePayrollStore } from '@/stores/payroll'
import { payslipsByPeriod, payrollTotal } from '@/data/query'
import { formatCurrency } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader'
import KpiCard from '@/components/ui/KpiCard'
import EmptyState from '@/components/ui/EmptyState'
import PayslipCard from '@/components/hr/PayslipCard'

export default function PayrollPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('payroll.title'))
  const lang = i18n.language
  const payslips = usePayrollStore((s) => s.payslips)
  const period = usePayrollStore((s) => s.period)
  const setPeriod = usePayrollStore((s) => s.setPeriod)

  const periods = useMemo(() => Array.from(new Set(payslips.map((p) => p.period))).sort().reverse(), [payslips])
  const rows = useMemo(() => payslipsByPeriod(payslips, period), [payslips, period])
  const total = payrollTotal(payslips, period)
  const average = rows.length ? Math.round(total / rows.length) : 0

  const periodLabel = (p: string) => {
    const [y, m] = p.split('-')
    return new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric' }).format(new Date(Number(y), Number(m) - 1, 1))
  }

  return (
    <>
      <PageHeader
        title={t('payroll.title')}
        subtitle={t('payroll.subtitle')}
        action={
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card"
          >
            {periods.map((p) => (
              <option key={p} value={p}>{periodLabel(p)}</option>
            ))}
          </select>
        }
      />

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard title={t('payroll.total')} value={formatCurrency(total, lang)} icon="file-text" accent="brand" />
        <KpiCard title={t('payroll.headcount')} value={rows.length} icon="users" accent="info" />
        <KpiCard title={t('payroll.average')} value={formatCurrency(average, lang)} icon="dollar" accent="success" />
      </div>

      {rows.length === 0 ? (
        <EmptyState icon="file-text" title={t('common.noResults')} />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((p) => (
            <PayslipCard key={p.id} payslip={p} />
          ))}
        </div>
      )}
    </>
  )
}
