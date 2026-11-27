import { useEffect, lazy, Suspense, type ReactNode } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import PublicLayout from '@/components/layout/PublicLayout'
import AppLayout from '@/components/layout/AppLayout'
import { useUiStore } from '@/stores/ui'
import { useAuthStore } from '@/stores/auth'

// Public (careers site)
const CareersPage = lazy(() => import('@/pages/public/CareersPage'))
const JobsPage = lazy(() => import('@/pages/public/JobsPage'))
const JobDetailPage = lazy(() => import('@/pages/public/JobDetailPage'))
const AboutPage = lazy(() => import('@/pages/public/AboutPage'))
const ContactPage = lazy(() => import('@/pages/public/ContactPage'))

// Auth (blank)
const LoginPage = lazy(() => import('@/pages/public/LoginPage'))
const RegisterPage = lazy(() => import('@/pages/public/RegisterPage'))
const ForgotPasswordPage = lazy(() => import('@/pages/public/ForgotPasswordPage'))

// App (authenticated)
const DashboardPage = lazy(() => import('@/pages/app/DashboardPage'))
const EmployeesPage = lazy(() => import('@/pages/app/EmployeesPage'))
const RecruitmentPage = lazy(() => import('@/pages/app/RecruitmentPage'))
const TimePage = lazy(() => import('@/pages/app/TimePage'))
const LeavePage = lazy(() => import('@/pages/app/LeavePage'))
const PayrollPage = lazy(() => import('@/pages/app/PayrollPage'))
const SettingsPage = lazy(() => import('@/pages/app/SettingsPage'))
const NotFoundPage = lazy(() => import('@/pages/app/NotFoundPage'))

function RequireAuth({ children }: { children: ReactNode }) {
  const isAuth = useAuthStore((s) => s.isAuthenticated())
  const location = useLocation()
  if (!isAuth) {
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />
  }
  return <>{children}</>
}

function PageLoader() {
  return (
    <div className="flex h-screen w-full items-center justify-center" style={{ backgroundColor: 'var(--tx-body-bg)' }}>
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
    </div>
  )
}

export default function App() {
  const applyTheme = useUiStore((s) => s.applyTheme)

  useEffect(() => {
    applyTheme()
    document.title = 'RH — Gestão de Pessoas'
  }, [applyTheme])

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public careers site */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<CareersPage />} />
          <Route path="/vagas" element={<JobsPage />} />
          <Route path="/vagas/:slug" element={<JobDetailPage />} />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="/contato" element={<ContactPage />} />
        </Route>

        {/* Auth (blank layout) */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/registro" element={<RegisterPage />} />
        <Route path="/esqueci-senha" element={<ForgotPasswordPage />} />

        {/* App (guarded, sidebar layout) */}
        <Route
          path="/app"
          element={
            <RequireAuth>
              <AppLayout />
            </RequireAuth>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="funcionarios" element={<EmployeesPage />} />
          <Route path="recrutamento" element={<RecruitmentPage />} />
          <Route path="ponto" element={<TimePage />} />
          <Route path="ferias" element={<LeavePage />} />
          <Route path="folha" element={<PayrollPage />} />
          <Route path="configuracoes" element={<SettingsPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}
