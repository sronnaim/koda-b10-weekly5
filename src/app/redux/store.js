import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { storage } from "./storages/localStorage.storage";
import { FLUSH, PAUSE, PERSIST, persistReducer, persistStore, PURGE, REGISTER, REHYDRATE } from "redux-persist";
import sessionReducer from './slices/session.slice'

const appReducer = combineReducers({
  session: sessionReducer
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