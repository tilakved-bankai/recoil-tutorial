import { atom, selector, useRecoilCallback } from "recoil";

export const recipesAtom = atom({
  key: "recipes",
  default: [],
});

export const searchMenuAtom = atom({
  key: 'searchState',
  default: '',
});

export const sortTypeMenuAtom = atom({
  key: 'sortTypeState',
  default: 'name', // options: 'name', 'rating', 'calories'
});

export const sortDirectionMenuAtom = atom({
  key: 'sortDirectionState',
  default: 'asc', // 'asc' or 'desc'
});

export const counterState = atom({
  key: "counterState",
  default: 1,
});

export const doubleCount = selector({
  key: "doubleCount",
  set: ({get, set}) => {
    const count = get(counterState);
    set(counterState, count * 2)
  },
  get: ({ get }) => {
    const count = get(counterState);
    return count * 2;
  },
});

