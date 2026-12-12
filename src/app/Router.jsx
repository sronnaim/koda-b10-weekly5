import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import AppLayout from '../layouts/App'
import Home from '../pages/Home'
import { RouteError } from '../components/Error'
import TrackPage from '../pages/Track'
import HelpPage from '../pages/Help'
import FeedPage from '../pages/Feed'
import ReceiptPage from '../pages/Receipt'
import AdminPage from '../features/admin/pages/Admin'
import FileReportLayout from '../features/report/layouts/FileReport'
import ReportDetailPage from '../features/report/pages/ReportDetail'
import NotificationsPage from '../features/notifications/pages/Notifications'
import AccountLayout from '../features/account/layouts/Account'
import MyComplaints from '../features/account/components/MyComplaints'
import MyProfile from '../features/account/components/MyProfile'
import MyAlerts from '../features/account/components/MyAlerts'
import MyPrivacy from '../features/account/components/MyPrivacy'
import MySecurity from '../features/account/components/MySecurity'
import FileReportCategory from '../features/report/components/FileReportCategory'
import FileReportLocation from '../features/report/components/FileReportLocation'
import FileReportEvidence from '../features/report/components/FileReportEvidence'
import FileReportDetails from '../features/report/components/FileReportDetails'
import { paths } from './paths'
import { FILE_REPORT_STEPS } from '../entities/report/report.schema'
import { authMiddleware } from '../features/auth/middlewares/auth'

const router = createBrowserRouter([{
  Component: AppLayout,
  errorElement: <RouteError className="h-screen" />,
  children: [{
    path: paths.home,
    Component: Home,
  }, {
    errorElement: <RouteError className="grow" />,
    children: [{
      path: paths.receipt,
      Component: ReceiptPage,
    }, {
      path: paths.help,
      Component: HelpPage,
    }, {
      path: paths.track,
      Component: TrackPage,
    }, {
      path: paths.feed,
      Component: FeedPage,
    }, {
      path: paths.admin,
      Component: AdminPage
    }, {
      path: paths.notifications,
      Component: NotificationsPage
    }]
  },
  {
    path: paths.newReport,
    middleware: [authMiddleware],
    Component: FileReportLayout,
    children: [{
      index: true,
      Component: FileReportCategory,
      handle: FILE_REPORT_STEPS.cat.handle
    }, {
      path: paths.newReportLocation,
      Component: FileReportLocation,
      handle: FILE_REPORT_STEPS.location.handle
    }, {
      path: paths.newReportEvidence,
      Component: FileReportEvidence,
      handle: FILE_REPORT_STEPS.evidence.handle
    }, {
      path: paths.newReportDetails,
      Component: FileReportDetails,
      handle: FILE_REPORT_STEPS.details.handle
    }]
  }, {
    path: paths.reportDetail,
    Component: ReportDetailPage
  }, {
    path: paths.myAccountRoot,
    middleware: [authMiddleware],
    Component: AccountLayout,
    children: [{
      index: true,
      element: <Navigate to={paths.myProfile} replace />
    }, {
      path: paths.myComplaints,
      Component: MyComplaints,
    }, {
      path: paths.myProfile,
      Component: MyProfile,
    }, {
      path: paths.myAlerts,
      Component: MyAlerts
    }, {
      path: paths.myPrivacy,
      Component: MyPrivacy
    }, {
      path: paths.mySecurity,
      Component: MySecurity
    }]
  }]
}])

function AppRouter() {
  return (
    <RouterProvider router={router} />
  )
}

export default AppRouter