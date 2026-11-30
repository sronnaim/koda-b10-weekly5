import { fakePersistor } from "../../lib/fakeServer/redux/store"

export const appReady = new Promise((resolve) => {
  const check = () => fakePersistor.getState().bootstrapped

  if (check()) return resolve()

  const unsub = fakePersistor.subscribe(() => {
    if (check()) {
      unsub()
      resolve()
    }
  })
})