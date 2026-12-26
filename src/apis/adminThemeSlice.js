import { createSlice } from "@reduxjs/toolkit";

// Default values extracted from the ACTUAL existing AdminDashboard styles
export const DEFAULT_ADMIN_THEME = {
  // Header
  headerBg: "linear-gradient(135deg, #011f3d 0%, #023861 50%, #035a96 100%)",
  headerBgType: "gradient", // "solid" | "gradient"
  headerBgSolid: "#023861",
  headerTextColor: "#ffffff",
  headerFontFamily: "Montserrat, sans-serif",
  headerFontSize: "1.35",
  headerFontWeight: "700",
  headerHeight: "72",
  logoSize: "64",
  logoAlignment: "left",
  logoUrl: "",

  // Sidebar
  sidebarBg: "#ffffff",
  sidebarTextColor: "#38546b",
  sidebarActiveBg: "linear-gradient(90deg, #023861, #035a96)",
  sidebarActiveBgSolid: "#023861",
  sidebarActiveBgType: "gradient",
  sidebarActiveText: "#ffffff",
  sidebarHoverBg: "rgba(2,56,97,0.06)",
  sidebarFontFamily: "Montserrat, sans-serif",
  sidebarFontSize: "1",
  sidebarFontWeight: "500",
  sidebarWidth: "260",
  menuItemPaddingX: "1.5",
  menuItemPaddingY: "1.15",
  menuItemSpacing: "0.5",
  iconColor: "#38546b",
  activeIconColor: "#ffffff",
  sidebarBorderRight: "1px solid rgba(2,56,97,0.08)",
  sidebarBoxShadow: "3px 0 18px rgba(2,56,97,0.06)",

  // Footer
  footerBg: "#023861",
  footerTextColor: "#ffffff",
  footerFontFamily: "Montserrat, sans-serif",
  footerFontSize: "0.875",
  footerFontWeight: "400",
  footerHeight: "40",
  footerAlignment: "center",

  // General Colors
  primaryColor: "#023861",
  secondaryColor: "#035a96",
  accentColor: "#f0a500",
  mainBg: "#f5f8fb",
  mainTextColor: "#1e293b",
  borderColor: "rgba(2,56,97,0.08)",
  cardBg: "#ffffff",
  buttonBg: "linear-gradient(90deg, #023861, #035a96)",
  buttonBgSolid: "#023861",
  buttonBgType: "gradient",
  buttonHoverBg: "linear-gradient(90deg, #011f3d, #023861)",
  buttonTextColor: "#ffffff",

  // Typography
  globalFontFamily: "Montserrat, sans-serif",
  baseFontSize: "14",

  // Shape
  borderRadius: "8",
  cardRadius: "12",
  buttonRadius: "8",
  inputRadius: "4",

  // Spacing
  cardSpacing: "2.5",
  sectionSpacing: "3",
};

const adminThemeSlice = createSlice({
  name: "adminTheme",
  initialState: {
    savedConfig: DEFAULT_ADMIN_THEME,
    currentConfig: DEFAULT_ADMIN_THEME,
    isDirty: false,
  },
  reducers: {
    updateCurrentConfig: (state, action) => {
      state.currentConfig = { ...state.currentConfig, ...action.payload };
      state.isDirty =
        JSON.stringify(state.currentConfig) !==
        JSON.stringify(state.savedConfig);
    },
    saveConfig: (state) => {
      state.savedConfig = { ...state.currentConfig };
      state.isDirty = false;
    },
    resetToSaved: (state) => {
      state.currentConfig = { ...state.savedConfig };
      state.isDirty = false;
    },
    resetToDefault: (state) => {
      state.currentConfig = { ...DEFAULT_ADMIN_THEME };
      state.isDirty =
        JSON.stringify(DEFAULT_ADMIN_THEME) !==
        JSON.stringify(state.savedConfig);
    },
  },
});

export const { updateCurrentConfig, saveConfig, resetToSaved, resetToDefault } =
  adminThemeSlice.actions;

export const adminThemeReducer = adminThemeSlice.reducer;
export default adminThemeSlice.reducer;
