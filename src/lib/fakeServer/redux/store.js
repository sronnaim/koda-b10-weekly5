import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { storage } from "../../redux-persist/localStorage.storage";
import fakeUsersReducer from './slices/users.slice'
import fakeSessionsReducer from './slices/sessions.slice'
import fakeReportsReducer from './slices/reports.slice'
import fakeEvidencesReducer from './slices/evidences.slice'
import persistReducer from "redux-persist/es/persistReducer";
import { FLUSH, PAUSE, PERSIST, persistStore, PURGE, REGISTER, REHYDRATE } from "redux-persist";

const fakeReducer = combineReducers({
  users: fakeUsersReducer,
  sessions: fakeSessionsReducer,
  reports: fakeReportsReducer,
  evidences: fakeEvidencesReducer
})

const fakePersistConfig = {
  key: 'fake',
  storage
}

export const fakeStore = configureStore({
  reducer: persistReducer(fakePersistConfig, fakeReducer),
  middleware: (gdm) =>
    gdm({
      serializableCheck: {
        ignoreActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
      }
    })
})

export const fakePersistor = persistStore(fakeStore)