import { useEffect, useRef } from "react"
import { Outlet, ScrollRestoration, useLocation } from "react-router"
import AuthModal from './components/AuthModal'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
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
    </>
  )
}

export default App