import { Route, Routes, Outlet } from 'react-router'
import SideNav from '../../layouts/side-nav/SideNav'
import Dashboard from '../../pages/admin/Dashboard/Dashboard'
import Users from '../../pages/admin/users/Users'
import Requests from '../../pages/admin/requests/Requests'
import Reviews from '../../pages/admin/reviews/Reviews'
import Plans from '../../pages/admin/plans/Plans'
import Finance from '../../pages/admin/finance/Finance'
import Settings from '../../pages/admin/settings/Settings'
import NotFoundPage from '../../pages/not-found-page/NotFoundPage'
import styles from './AdminRouter.module.css'
import TopNav from '../../layouts/top-nav/TopNav'

function AdminLayout() {
  return (
    <div className={styles.adminLayoutContainer}>
      <SideNav />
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
