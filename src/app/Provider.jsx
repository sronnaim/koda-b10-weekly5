import { Provider as ReduxProvider } from "react-redux"
import { PersistGate } from "redux-persist/lib/integration/react"
import { appPersistor, appStore } from "./store"
import { selectTotalUsers, usersActions } from "../entities/users/users.slice"

async function seed() {
  try {
    const total = selectTotalUsers(appStore.getState())
    if (total !== 0)
      return

    const res = await fetch('/users.seed.json')

    if (!res.ok)
      throw new Error(`Failed seeding data: ${res.status} ${res.statusText}`)

    const data = await res.json()

    appStore.dispatch(usersActions.seeded(Object.fromEntries(data.map(u => [u.id, u]))))
  } catch (err) {
    console.error(err)
  }
}

function AppProvider({ children }) {
  return (
    <ReduxProvider store={appStore}>
      <PersistGate loading={null} persistor={appPersistor} onBeforeLift={seed}>
        {children}
      </PersistGate>
    </ReduxProvider>
  )
}

export default AppProvider