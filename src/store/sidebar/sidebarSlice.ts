import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/store/store";
import type { SidebarState } from "./types";

const initialState: SidebarState = {
  isOpen: true,
  isHover: false,
  expandedMenus: {},
};

const sidebarSlice = createSlice({
  name: "sidebar",
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.isOpen = !state.isOpen;
    },
    setIsSidebarHover: (state, action: PayloadAction<boolean>) => {
      state.isHover = action.payload;
    },
    toggleExpandedMenu: (state, action: PayloadAction<string>) => {
      const menuName = action.payload;
      state.expandedMenus[menuName] = !state.expandedMenus[menuName];
    },
    resetExpandedMenus: (state) => {
      state.expandedMenus = {};
    },
  },
});

export const selectSidebarOpen = (state: RootState) => state.sidebar.isOpen;
export const selectSidebarHover = (state: RootState) => state.sidebar.isHover;
export const selectExpandedMenus = (state: RootState) =>
  state.sidebar.expandedMenus ?? {};

export const {
  toggleSidebar,
  setIsSidebarHover,
  toggleExpandedMenu,
  resetExpandedMenus,
} = sidebarSlice.actions;

export const sidebarReducerPath = sidebarSlice.name;
export default sidebarSlice.reducer;
