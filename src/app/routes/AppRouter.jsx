import {
  HashRouter,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'

import AppLayout from './AppLayout.jsx'
import { ROUTES } from './routePaths.js'

import WelcomePage from '../../features/auth/WelcomePage.jsx'
import HomePage from '../../features/home/HomePage.jsx'
import GamesPage from '../../features/games/GamesPage.jsx'
import WatchTogetherPage from '../../features/watch-together/WatchTogetherPage.jsx'
import MemoriesPage from '../../features/memories/MemoriesPage.jsx'
import ChatPage from '../../features/chat/ChatPage.jsx'
import SettingsPage from '../../features/settings/SettingsPage.jsx'
import SharedSpacePage from '../../features/shared-space/SharedSpacePage.jsx'
import RegisterPage from '../../features/auth/RegisterPage.jsx'
import LoginPage from '../../features/auth/LoginPage.jsx'
import ForgotPasswordPage from '../../features/auth/ForgotPasswordPage.jsx'
import ResetPasswordPage from '../../features/auth/ResetPasswordPage.jsx'
import InvitePage from '../../features/invitations/InvitePage.jsx'

function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route path={ROUTES.WELCOME} element={<WelcomePage />} />

        <Route path={ROUTES.INVITE} element={<InvitePage />} />

        <Route element={<AppLayout />}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.GAMES} element={<GamesPage />} />
          <Route path={ROUTES.WATCH} element={<WatchTogetherPage />} />
          <Route path={ROUTES.MEMORIES} element={<MemoriesPage />} />
          <Route path={ROUTES.CHAT} element={<ChatPage />} />
          <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
          <Route path={ROUTES.SHARED_SPACE} element={<SharedSpacePage />} />
        </Route>

        <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route
          path={ROUTES.FORGOT_PASSWORD}
          element={<ForgotPasswordPage />}
        />
        <Route
          path={ROUTES.RESET_PASSWORD}
          element={<ResetPasswordPage />}
        />

        <Route path="*" element={<Navigate to={ROUTES.WELCOME} replace />} />
      </Routes>
    </HashRouter>
  )
}

export default AppRouter