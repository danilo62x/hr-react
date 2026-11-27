import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useRecruitStore } from '@/stores/recruit'
import { usePeopleStore } from '@/stores/people'
import { TESTIMONIALS } from '@/data/mock'
import { employeeById } from '@/data/query'
import IconBase from '@/components/ui/IconBase'
import Avatar from '@/components/ui/Avatar'
import JobCard from '@/components/hr/JobCard'

const VALUES = [
  { icon: 'heart', key: 'people' },
  { icon: 'award', key: 'ownership' },
  { icon: 'trending-up', key: 'growth' },
  { icon: 'users', key: 'diversity' },
  { icon: 'eye', key: 'transparency' },
  { icon: 'clock', key: 'balance' },
]

const BENEFITS = [
  { icon: 'heart', key: 'health' },
  { icon: 'home', key: 'remote' },
  { icon: 'award', key: 'learning' },
  { icon: 'calendar-check', key: 'vacation' },
  { icon: 'trending-up', key: 'equity' },
  { icon: 'shield-check', key: 'wellness' },
]

const STATS = [
  { value: '120+', key: 'people' },
  { value: '78', key: 'nps' },
  { value: '85%', key: 'remote' },
  { value: '3.4', key: 'tenure' },
]

export default function CareersPage() {
  const { t } = useTranslation()
  usePageTitle()
  const jobs = useRecruitStore((s) => s.jobs)
  const employees = usePeopleStore((s) => s.employees)
  const featured = jobs.filter((j) => j.status === 'open').slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-500/10" />
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-themed bg-card-bg px-3 py-1 text-xs font-medium text-brand-600 surface-card">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              {t('landing.hero.badge')}
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-heading sm:text-5xl lg:text-6xl">
              {t('landing.hero.title')}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">{t('landing.hero.subtitle')}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/vagas"
                className="flex h-12 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-semibold text-white shadow-theme-md transition hover:bg-brand-600"
              >
                {t('landing.hero.ctaPrimary')}
                <IconBase name="arrow-right" size={18} />
              </Link>
              <Link
                to="/sobre"
                className="flex h-12 items-center justify-center rounded-lg border border-themed bg-card-bg px-6 text-sm font-semibold text-body transition hover:bg-gray-50 surface-card dark:hover:bg-gray-800"
              >
                {t('landing.hero.ctaSecondary')}
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.key} className="surface-card rounded-2xl border p-5 text-center">
                <p className="text-2xl font-bold text-heading sm:text-3xl">{s.value}</p>
                <p className="mt-1 text-xs text-muted">{t(`landing.stats.${s.key}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-heading">{t('landing.values.title')}</h2>
          <p className="mt-3 text-muted">{t('landing.values.subtitle')}</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.key} className="surface-card rounded-2xl border p-6 transition hover:shadow-theme-md">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase name={v.icon} size={24} />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-heading">{t(`landing.values.items.${v.key}.title`)}</h3>
              <p className="mt-2 text-sm text-muted">{t(`landing.values.items.${v.key}.desc`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="border-y border-themed bg-card-bg surface-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-heading">{t('landing.benefits.title')}</h2>
            <p className="mt-3 text-muted">{t('landing.benefits.subtitle')}</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b) => (
              <div key={b.key} className="flex items-center gap-3 rounded-xl border border-themed p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                  <IconBase name={b.icon} size={20} />
                </span>
                <p className="text-sm font-medium text-heading">{t(`landing.benefits.items.${b.key}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured jobs */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-heading">{t('landing.featured.title')}</h2>
            <p className="mt-2 text-muted">{t('landing.featured.subtitle')}</p>
          </div>
          <Link to="/vagas" className="hidden text-sm font-medium text-brand-600 hover:text-brand-700 sm:block">
            {t('landing.featured.viewAll')}
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-themed bg-card-bg surface-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-heading">{t('landing.testimonials.title')}</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((tm) => {
              const emp = employeeById(employees, tm.employeeId)
              return (
                <figure key={tm.id} className="rounded-2xl border border-themed p-6">
                  <blockquote className="text-sm text-body">“{t(`landing.testimonials.${tm.quoteKey}`)}”</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <Avatar src={emp?.avatar} name={emp?.name} size="sm" />
                    <div>
                      <p className="text-sm font-semibold text-heading">{emp?.name}</p>
                      <p className="text-xs text-muted">{emp?.role}</p>
                    </div>
                  </figcaption>
                </figure>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-brand-500 px-6 py-14 text-center">
          <h2 className="text-3xl font-bold text-white">{t('landing.cta.title')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-brand-50">{t('landing.cta.subtitle')}</p>
          <Link
            to="/vagas"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-lg bg-white px-6 text-sm font-semibold text-brand-600 transition hover:bg-brand-50"
          >
            {t('landing.cta.button')}
          </Link>
        </div>
      </section>
    </>
  )
}
