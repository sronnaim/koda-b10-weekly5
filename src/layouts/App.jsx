import { useEffect, useRef } from "react"
import { Outlet, ScrollRestoration, useLocation } from "react-router"
import Header from '../components/Header'
import Footer from '../components/Footer'
import AuthModal from "../features/auth/components/AuthModal"
import ResetStoreBtn from "../features/dev/components/ResetStore"

function AppLayout() {
  const authDialogRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    authDialogRef.current?.close()
  }, [pathname])

  return (
    <>
      <ScrollRestoration />
      <AuthModal dialogRef={authDialogRef} />
      <Header authDialogRef={authDialogRef} />
      <Outlet />
      <Footer />
      <ResetStoreBtn />
    </>
  )
}

export default AppLayout