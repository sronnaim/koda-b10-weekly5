import { fakePersistor } from "./store";

export const fakeReady = new Promise((resolve) => {
  const check = () => fakePersistor.getState().bootstrapped;

  if (check()) return resolve();

  const unsub = fakePersistor.subscribe(() => {
    if (check()) {
      unsub()
      resolve()
    }
  });
});