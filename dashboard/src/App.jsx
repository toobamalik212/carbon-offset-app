import { Navigate, Outlet, Route, Routes } from 'react-router'
import Header from './components/Header.jsx'
import HowWeCalculate from './pages/HowWeCalculate.jsx'
import NotFound from './pages/NotFound.jsx'
import Preview from './pages/Preview.jsx'
import OnboardingModule from './modules/onboarding/OnboardingModule.jsx'
import SignInPage from './modules/onboarding/SignInPage.jsx'
import StartRedirect from './modules/onboarding/StartRedirect.jsx'
import AppShell from './components/app-shell/AppShell.jsx'
import MetricsPage from './modules/metrics/MetricsPage.jsx'
import ContributePage from './modules/contribute/ContributePage.jsx'
import LeaderboardPage from './modules/leaderboard/LeaderboardPage.jsx'
import SettingsPage from './modules/settings/SettingsPage.jsx'

// The older pages keep the top header until their modules replace them
function LegacyLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <Outlet />
      </main>
    </div>
  )
}

export default function App() {
  return (
    // Shows the one page whose path matches the address bar
    <Routes>
      {/* "/" sends people to onboarding, sign-in or the dashboard */}
      <Route path="/" element={<StartRedirect />} />

      {/* Module 01: Getting started (flow F1) */}
      <Route path="/onboarding/:stepId" element={<OnboardingModule />} />
      <Route path="/onboarding" element={<StartRedirect />} />
      <Route path="/sign-in" element={<SignInPage />} />

      {/* The dashboard: side navigation with one tab per module (flows F2 to F5) */}
      <Route element={<AppShell />}>
        <Route path="/dashboard" element={<MetricsPage />} />
        <Route path="/contribute" element={<ContributePage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
      <Route path="/metrics" element={<Navigate to="/dashboard" replace />} />
      {/* Retired pages from the old calculator idea; Ecobex now tracks automatically */}
      <Route path="/calculator" element={<Navigate to="/" replace />} />
      <Route path="/results" element={<Navigate to="/" replace />} />

      <Route element={<LegacyLayout />}>
        <Route path="/how-we-calculate" element={<HowWeCalculate />} />
        {/* Design system showcase, for checking the Untitled UI components */}
        <Route path="/preview" element={<Preview />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
