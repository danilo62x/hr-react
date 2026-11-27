import { useState } from 'react'
import { Formik, Form } from 'formik'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { usePeopleStore } from '@/stores/people'
import { useUiStore } from '@/stores/ui'
import { COMPANY } from '@/data/mock'
import { headByDepartment } from '@/data/query'
import PageHeader from '@/components/app/PageHeader'
import Tabs from '@/components/ui/Tabs'
import Avatar from '@/components/ui/Avatar'
import SwitchToggle from '@/components/ui/SwitchToggle'
import IconBase from '@/components/ui/IconBase'
import { TextField } from '@/components/ui/FormikField'

export default function SettingsPage() {
  const { t } = useTranslation()
  usePageTitle(t('settings.title'))
  const user = useAuthStore((s) => s.user)
  const updateProfile = useAuthStore((s) => s.updateProfile)
  const employees = usePeopleStore((s) => s.employees)
  const departments = usePeopleStore((s) => s.departments)
  const notify = useUiStore((s) => s.notifySuccess)
  const [tab, setTab] = useState(0)

  const [notif, setNotif] = useState({ email: true, push: false, candidates: true, leave: true })

  const profile = (
    <Formik
      initialValues={{ name: user?.name ?? '', email: user?.email ?? '', role: user?.role ?? '', company: user?.company ?? '' }}
      enableReinitialize
      onSubmit={(values, { setSubmitting }) => {
        updateProfile(values)
        notify(t('settings.profile.saved'))
        setSubmitting(false)
      }}
    >
      <Form className="max-w-xl space-y-4">
        <div className="flex items-center gap-4">
          <Avatar name={user?.name} size="lg" />
          <button type="button" className="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800">
            {t('settings.profile.changePhoto')}
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField name="name" label={t('settings.profile.name')} />
          <TextField name="email" label={t('settings.profile.email')} type="email" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField name="role" label={t('settings.profile.role')} />
          <TextField name="company" label={t('settings.profile.company')} />
        </div>
        <button type="submit" className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          {t('settings.profile.save')}
        </button>
      </Form>
    </Formik>
  )

  const company = (
    <Formik
      initialValues={{ name: COMPANY.name, legalName: COMPANY.legalName, cnpj: COMPANY.cnpj, city: COMPANY.city }}
      onSubmit={(_v, { setSubmitting }) => {
        notify(t('settings.company.saved'))
        setSubmitting(false)
      }}
    >
      <Form className="max-w-xl space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField name="name" label={t('settings.company.name')} />
          <TextField name="legalName" label={t('settings.company.legalName')} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField name="cnpj" label={t('settings.company.cnpj')} />
          <TextField name="city" label={t('settings.company.city')} />
        </div>
        <button type="submit" className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          {t('settings.company.save')}
        </button>
      </Form>
    </Formik>
  )

  const deptRows = headByDepartment(employees, departments)
  const departmentsTab = (
    <div>
      <p className="mb-4 text-sm text-muted">{t('settings.departments.desc')}</p>
      <ul className="space-y-2">
        {deptRows.map((d) => (
          <li key={d.department.id} className="flex items-center gap-3 rounded-xl border border-themed p-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg text-white" style={{ backgroundColor: d.department.color }}>
              <IconBase name={d.department.icon} size={16} />
            </span>
            <span className="flex-1 text-sm font-medium text-heading">{d.department.name}</span>
            <span className="text-xs text-muted">{t('settings.departments.people', { count: d.count })}</span>
          </li>
        ))}
      </ul>
    </div>
  )

  const Row = ({ k, val, onChange }: { k: string; val: boolean; onChange: (v: boolean) => void }) => (
    <div className="flex items-center justify-between border-b border-themed py-4 last:border-0">
      <div>
        <p className="text-sm font-medium text-heading">{t(`settings.notifications.${k}`)}</p>
        <p className="text-xs text-muted">{t(`settings.notifications.${k}Desc`)}</p>
      </div>
      <SwitchToggle checked={val} onChange={onChange} />
    </div>
  )

  const notifications = (
    <div className="max-w-xl">
      <Row k="email" val={notif.email} onChange={(v) => setNotif({ ...notif, email: v })} />
      <Row k="push" val={notif.push} onChange={(v) => setNotif({ ...notif, push: v })} />
      <Row k="candidates" val={notif.candidates} onChange={(v) => setNotif({ ...notif, candidates: v })} />
      <Row k="leave" val={notif.leave} onChange={(v) => setNotif({ ...notif, leave: v })} />
      <button type="button" onClick={() => notify(t('settings.notifications.saved'))} className="mt-5 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
        {t('common.save')}
      </button>
    </div>
  )

  return (
    <>
      <PageHeader title={t('settings.title')} subtitle={t('settings.subtitle')} />
      <div className="surface-card rounded-2xl border p-6">
        <Tabs
          value={tab}
          onChange={setTab}
          tabs={[
            { label: t('settings.tabs.profile'), icon: 'user', content: profile },
            { label: t('settings.tabs.company'), icon: 'building', content: company },
            { label: t('settings.tabs.departments'), icon: 'briefcase', content: departmentsTab },
            { label: t('settings.tabs.notifications'), icon: 'bell', content: notifications },
          ]}
        />
      </div>
    </>
  )
}
