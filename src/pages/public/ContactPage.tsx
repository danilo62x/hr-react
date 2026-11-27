import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useUiStore } from '@/stores/ui'
import { COMPANY } from '@/data/mock'
import IconBase from '@/components/ui/IconBase'
import { TextField, TextAreaField } from '@/components/ui/FormikField'

export default function ContactPage() {
  const { t } = useTranslation()
  usePageTitle(t('contact.title'))
  const notify = useUiStore((s) => s.notifySuccess)

  const schema = Yup.object({
    name: Yup.string().required(),
    email: Yup.string().email().required(),
    message: Yup.string().required(),
  })

  const info = [
    { icon: 'mail', label: t('contact.email_'), value: 'rh@nimbus.com' },
    { icon: 'phone', label: t('contact.phone'), value: '+55 11 4000-1234' },
    { icon: 'map-pin', label: t('contact.address'), value: COMPANY.city },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-heading sm:text-4xl">{t('contact.title')}</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">{t('contact.subtitle')}</p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="surface-card rounded-2xl border p-6 md:p-8">
            <Formik
              initialValues={{ name: '', email: '', subject: '', message: '' }}
              validationSchema={schema}
              onSubmit={(_v, { setSubmitting, resetForm }) => {
                notify(t('contact.success'))
                setSubmitting(false)
                resetForm()
              }}
            >
              <Form className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField name="name" label={t('contact.name')} />
                  <TextField name="email" label={t('contact.email')} type="email" />
                </div>
                <TextField name="subject" label={t('contact.subject')} />
                <TextAreaField name="message" label={t('contact.message')} rows={5} />
                <button type="submit" className="rounded-lg bg-brand-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
                  {t('contact.send')}
                </button>
              </Form>
            </Formik>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-sm font-semibold text-heading">{t('contact.infoTitle')}</h2>
          {info.map((i) => (
            <div key={i.label} className="surface-card flex items-center gap-3 rounded-xl border p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase name={i.icon} size={18} />
              </span>
              <div>
                <p className="text-xs text-muted">{i.label}</p>
                <p className="text-sm font-medium text-heading">{i.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
