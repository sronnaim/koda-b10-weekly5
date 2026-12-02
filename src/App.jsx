import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import { PersistGate } from 'redux-persist/integration/react'
import { Provider as ReduxProvider } from 'react-redux'

import { FILE_REPORT_STEPS } from './features/reports/schema/report.schema'
import { paths } from './app/paths'

import AppLayout from './AppLayout'
import './index.css'

import HomePage from './features/home/pages/Home'

import FileReportLayout from './features/reports/layouts/FileReport'
import FileReportCategory from './features/reports/pages/FileReportCategory'
import FileReportLocation from './features/reports/pages/FileReportLocation'
import FileReportEvidence from './features/reports/pages/FileReportEvidence'
import FileReportDetails from './features/reports/pages/FileReportDetails'

import ReportDetail from './features/reports/pages/ReportDetail'

import MyAccountLayout from './features/account/layouts/MyAccount'
import MyComplaints from './features/account/pages/MyComplaints'
import MyProfile from './features/account/pages/MyProfile'
import MyAlerts from './features/account/pages/MyAlerts'
import MySecurity from './features/account/pages/MySecurity'
import MyPrivacy from './features/account/pages/MyPrivacy'

import FeedPage from './features/feed/pages/Feed'
import TrackPage from './features/track/pages/Track'
import ReceiptPage from './features/receipt/pages/Receipt'
import HelpPage from './features/help/pages/Help'
import AdminPage from './features/admin/pages/Admin'
import LoginPage from './features/login/pages/Login'
import RegisterPage from './features/register/pages/Register'

import { appPersistor, appStore } from './app/redux/store'
import { authMiddleware } from './app/middlewares'
import { syncSessionThunk } from './app/redux/slices/session.slice'
import { RouteError } from './components/Error'

const router = createBrowserRouter([{
  Component: AppLayout,
  errorElement: <RouteError className="h-screen" />,
  children: [{
    path: paths.home,
    Component: HomePage,
  }, {
    errorElement: <RouteError className="grow" />,
    children: [{
      path: paths.receipt,
      middleware: [authMiddleware],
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
    Component: ReportDetail
  }, {
    path: paths.myAccountRoot,
    middleware: [authMiddleware],
    Component: MyAccountLayout,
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
}, {
  path: paths.login,
  Component: LoginPage
}, {
  path: paths.register,
  Component: RegisterPage
}])

function App() {
  return (
    <ReduxProvider store={appStore}>
      <PersistGate loading={null} persistor={appPersistor} onBeforeLift={() => appStore.dispatch(syncSessionThunk())}>
        <RouterProvider router={router} />
      </PersistGate>
    </ReduxProvider>
  )
}

export default App