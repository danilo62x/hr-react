import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useRecruitStore } from '@/stores/recruit'
import { usePeopleStore } from '@/stores/people'
import { useUiStore } from '@/stores/ui'
import { departmentName } from '@/data/query'
import { formatCurrency } from '@/lib/format'
import IconBase from '@/components/ui/IconBase'
import Badge from '@/components/ui/Badge'
import ModalBase from '@/components/ui/ModalBase'
import EmptyState from '@/components/ui/EmptyState'
import Breadcrumb from '@/components/ui/Breadcrumb'
import { JobStatusPill } from '@/components/hr/StatusPill'
import { TextField, TextAreaField } from '@/components/ui/FormikField'

export default function JobDetailPage() {
  const { t, i18n } = useTranslation()
  const { slug } = useParams()
  const jobs = useRecruitStore((s) => s.jobs)
  const addCandidate = useRecruitStore((s) => s.addCandidate)
  const departments = usePeopleStore((s) => s.departments)
  const notify = useUiStore((s) => s.notifySuccess)
  const [modalOpen, setModalOpen] = useState(false)

  const job = jobs.find((j) => j.slug === slug)
  usePageTitle(job?.title)

  if (!job) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <EmptyState
          icon="briefcase"
          title={t('jobs.empty')}
          action={
            <Link to="/vagas" className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
              {t('jobs.title')}
            </Link>
          }
        />
      </div>
    )
  }

  const schema = Yup.object({
    name: Yup.string().required(),
    email: Yup.string().email().required(),
  })

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: t('nav.jobs'), href: '/vagas' },
          { label: job.title },
        ]}
      />

      <div className="surface-card mt-6 rounded-2xl border p-6 md:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-heading md:text-3xl">{job.title}</h1>
            <p className="mt-1 text-sm text-muted">{departmentName(departments, job.departmentId)}</p>
          </div>
          <JobStatusPill status={job.status} />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Badge color="gray" icon="map-pin">{job.location}</Badge>
          <Badge color="gray" icon="briefcase">{t(`jobs.modes.${job.mode}`)}</Badge>
          <Badge color="gray">{t(`jobs.levels.${job.level}`)}</Badge>
          <Badge color="gray">{t(`employees.contracts.${job.contract}`)}</Badge>
        </div>

        <div className="mt-6 rounded-xl border border-themed p-4">
          <p className="text-xs text-muted">{t('jobs.salaryRange')}</p>
          <p className="mt-1 text-lg font-bold text-brand-600 dark:text-brand-400">
            {formatCurrency(job.salaryFrom, i18n.language)} – {formatCurrency(job.salaryTo, i18n.language)}
          </p>
        </div>

        <div className="mt-6">
          <h2 className="text-base font-semibold text-heading">{t('jobs.about')}</h2>
          <p className="mt-2 text-sm text-muted">{job.summary}</p>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h2 className="text-base font-semibold text-heading">{t('jobs.requirements')}</h2>
            <ul className="mt-3 space-y-2">
              {job.requirements.map((r) => (
                <li key={r} className="flex items-start gap-2 text-sm text-body">
                  <IconBase name="check" size={16} className="mt-0.5 text-brand-500" /> {r}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-base font-semibold text-heading">{t('jobs.benefits')}</h2>
            <ul className="mt-3 space-y-2">
              {job.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-body">
                  <IconBase name="heart" size={16} className="mt-0.5 text-success-500" /> {b}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          disabled={job.status !== 'open'}
          className="mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-500 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:opacity-50 sm:w-auto sm:px-8"
        >
          <IconBase name="user-plus" size={18} /> {t('jobs.apply')}
        </button>
      </div>

      <ModalBase open={modalOpen} onClose={() => setModalOpen(false)} title={t('jobs.applyForm.title', { job: job.title })} size="md">
        <Formik
          initialValues={{ name: '', email: '', phone: '', linkedin: '', message: '' }}
          validationSchema={schema}
          onSubmit={(values, { setSubmitting, resetForm }) => {
            addCandidate({
              name: values.name,
              email: values.email,
              jobId: job.id,
              stage: 'triagem',
              rating: 0,
              source: 'Site de carreiras',
              resume: values.message || '—',
            })
            notify(t('jobs.applyForm.success'))
            setSubmitting(false)
            resetForm()
            setModalOpen(false)
          }}
        >
          <Form className="space-y-4">
            <TextField name="name" label={t('jobs.applyForm.name')} />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField name="email" label={t('jobs.applyForm.email')} type="email" />
              <TextField name="phone" label={t('jobs.applyForm.phone')} />
            </div>
            <TextField name="linkedin" label={t('jobs.applyForm.linkedin')} placeholder="https://linkedin.com/in/..." />
            <TextAreaField name="message" label={t('jobs.applyForm.message')} rows={3} />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800">
                {t('common.cancel')}
              </button>
              <button type="submit" className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600">
                {t('jobs.applyForm.submit')}
              </button>
            </div>
          </Form>
        </Formik>
      </ModalBase>
    </div>
  )
}
