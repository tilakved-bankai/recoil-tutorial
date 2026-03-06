import { atom } from "recoil";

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