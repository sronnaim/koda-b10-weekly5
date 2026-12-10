import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { FLUSH, PAUSE, PERSIST, persistReducer, persistStore, PURGE, REGISTER, REHYDRATE } from "redux-persist";
import { storage } from "../lib/localstorage";
import { usersReducer } from "../entities/users/users.slice";
import { sessionReducer } from "../entities/session/session.slice";
import { sessionsReducer } from "../entities/session/sessions.slice";
import { evidencesReducer } from "../entities/evidences/evidences.slice";
import { reportsReducer } from "../entities/report/reports.slice";

const appReducer = combineReducers({
  session: sessionReducer,
  users: usersReducer,
  sessions: sessionsReducer,
  reports: reportsReducer,
  evidences: evidencesReducer,
})

const persistConfig = {
  key: "app",
  storage,
}

export const appStore = configureStore({
  reducer: persistReducer(persistConfig, appReducer),
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: {
      ignoreActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
    }
  })
})

export const appPersistor = persistStore(appStore)

export const appStoreReady = new Promise((res) => {
  const ready = () => appPersistor.getState().bootstrapped

  if (ready()) return res()

  const unsub = appPersistor.subscribe(() => {
    if (ready()) res(unsub())
  })
})