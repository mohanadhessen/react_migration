import { Route, Routes, Outlet } from 'react-router'
import Navbar from '../../layouts/navbar/Navbar'
import Dashboard from '../../pages/Dashboard/Dashboard'
import Users from '../../pages/users/Users'
import Requests from '../../pages/requests/Requests'
import Reviews from '../../pages/reviews/Reviews'
import Plans from '../../pages/plans/Plans'
import Finance from '../../pages/finance/Finance'
import Settings from '../../pages/settings/Settings'
import NotFoundPage from '../../pages/not-found-page/NotFoundPage'
import styles from './AdminRouter.module.css'
import TopNav from '../../layouts/top-nav/TopNav'

function AdminLayout() {
  return (
    <div className={styles.adminLayoutContainer}>
      <Navbar />
      <main className={styles.mainContainer}>
        <TopNav />
        <Outlet />
      </main>
    </div>
  )
}

function AdminRouter() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="requests" element={<Requests />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="plans" element={<Plans />} />
        <Route path="finance" element={<Finance />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default AdminRouter
