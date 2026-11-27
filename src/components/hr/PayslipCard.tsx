import { useTranslation } from 'react-i18next'
import { usePeopleStore } from '@/stores/people'
import { useUiStore } from '@/stores/ui'
import { employeeById } from '@/data/query'
import { formatCurrency } from '@/lib/format'
import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'
import type { Payslip } from '@/data/types'

export default function PayslipCard({ payslip }: { payslip: Payslip }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const employees = usePeopleStore((s) => s.employees)
  const notify = useUiStore((s) => s.notify)
  const emp = employeeById(employees, payslip.employeeId)

  const totalEarn = payslip.earnings.reduce((s, e) => s + e.amount, 0)
  const totalDed = payslip.deductions.reduce((s, e) => s + e.amount, 0)

  return (
    <div className="surface-card rounded-2xl border p-5 shadow-theme-xs">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar src={emp?.avatar} name={emp?.name} size="md" />
          <div>
            <p className="text-sm font-semibold text-heading">{emp?.name ?? '—'}</p>
            <p className="text-xs text-muted">{emp?.role ?? ''}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => notify(t('payroll.exported'), 'success')}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-themed text-muted transition hover:text-brand-600"
          aria-label={t('payroll.export')}
          title={t('payroll.export')}
        >
          <IconBase name="download" size={16} />
        </button>
      </div>

      <dl className="mt-4 space-y-1.5 text-sm">
        {payslip.earnings.map((e) => (
          <div key={e.labelKey} className="flex justify-between">
            <dt className="text-muted">{t(`payroll.items.${e.labelKey}`)}</dt>
            <dd className="font-medium text-success-600">+{formatCurrency(e.amount, lang)}</dd>
          </div>
        ))}
        {payslip.deductions.map((d) => (
          <div key={d.labelKey} className="flex justify-between">
            <dt className="text-muted">{t(`payroll.items.${d.labelKey}`)}</dt>
            <dd className="font-medium text-error-600">−{formatCurrency(d.amount, lang)}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 flex items-center justify-between border-t border-themed pt-3">
        <span className="text-xs text-muted">
          {t('payroll.gross')}: {formatCurrency(totalEarn, lang)} · {t('payroll.deductionsTotal')}: {formatCurrency(totalDed, lang)}
        </span>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-sm font-medium text-heading">{t('payroll.net')}</span>
        <span className="text-lg font-bold text-brand-600 dark:text-brand-400">{formatCurrency(payslip.net, lang)}</span>
      </div>
    </div>
  )
}
