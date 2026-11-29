import { fakeReady } from "./ready";
import { usersAdapter, usersSliceActions } from "./slices/users.slice";
import { fakeStore } from "./store";


export async function seedIfEmpty() {
  await fakeReady;
  const seedData = await (await fetch('/users.seed.json')).json()
  if (usersAdapter.getSelectors().selectTotal(fakeStore.getState().users) === 0) {
    fakeStore.dispatch(usersSliceActions.seeded(Object.fromEntries(seedData.map(u => [u.id, u]))));
  }
}