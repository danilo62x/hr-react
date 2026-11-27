import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import IconBase from '@/components/ui/IconBase'

const STATS = [
  { value: '120+', key: 'people' },
  { value: '78', key: 'nps' },
  { value: '85%', key: 'remote' },
  { value: '3.4', key: 'tenure' },
]

export default function AboutPage() {
  const { t } = useTranslation()
  usePageTitle(t('about.title'))

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-heading sm:text-4xl">{t('about.title')}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">{t('about.subtitle')}</p>
      </div>

      <div className="surface-card mt-12 rounded-2xl border p-6 md:p-8">
        <h2 className="text-xl font-semibold text-heading">{t('about.storyTitle')}</h2>
        <p className="mt-3 text-sm text-muted">{t('about.story')}</p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="surface-card rounded-2xl border p-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
            <IconBase name="rocket" size={22} />
          </span>
          <h3 className="mt-4 text-lg font-semibold text-heading">{t('about.missionTitle')}</h3>
          <p className="mt-2 text-sm text-muted">{t('about.mission')}</p>
        </div>
        <div className="surface-card rounded-2xl border p-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
            <IconBase name="eye" size={22} />
          </span>
          <h3 className="mt-4 text-lg font-semibold text-heading">{t('about.visionTitle')}</h3>
          <p className="mt-2 text-sm text-muted">{t('about.vision')}</p>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-center text-xl font-semibold text-heading">{t('about.statsTitle')}</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.key} className="surface-card rounded-2xl border p-5 text-center">
              <p className="text-2xl font-bold text-heading sm:text-3xl">{s.value}</p>
              <p className="mt-1 text-xs text-muted">{t(`landing.stats.${s.key}`)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
