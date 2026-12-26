import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { DEFAULT_ADMIN_THEME } from "../../apis/adminThemeSlice";

/**
 * AdminThemeProvider
 * Wraps the AdminDashboard and injects CSS custom properties
 * scoped to the admin area only. Does NOT affect the global app.
 */
function AdminThemeProvider({ children }) {
  const containerRef = useRef(null);
  const savedConfig = useSelector((s) => s.adminTheme?.savedConfig ?? DEFAULT_ADMIN_THEME);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const vars = buildCSSVars(savedConfig);
    Object.entries(vars).forEach(([k, v]) => el.style.setProperty(k, v));
  }, [savedConfig]);

  return (
    <div ref={containerRef} className="admin-theme-root" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {children}
    </div>
  );
}

export function buildCSSVars(cfg) {
  const c = { ...DEFAULT_ADMIN_THEME, ...cfg };
  return {
    "--admin-header-bg":
      c.headerBgType === "gradient" ? c.headerBg : c.headerBgSolid,
    "--admin-header-text": c.headerTextColor,
    "--admin-header-font-family": c.headerFontFamily,
    "--admin-header-font-size": `${c.headerFontSize}rem`,
    "--admin-header-font-weight": c.headerFontWeight,
    "--admin-header-height": `${c.headerHeight}px`,
    "--admin-logo-size": `${c.logoSize}px`,

    "--admin-sidebar-bg": c.sidebarBg,
    "--admin-sidebar-text": c.sidebarTextColor,
    "--admin-sidebar-active-bg":
      c.sidebarActiveBgType === "gradient"
        ? c.sidebarActiveBg
        : c.sidebarActiveBgSolid,
    "--admin-sidebar-active-text": c.sidebarActiveText,
    "--admin-sidebar-hover": c.sidebarHoverBg,
    "--admin-sidebar-font-family": c.sidebarFontFamily,
    "--admin-sidebar-font-size": `${c.sidebarFontSize}rem`,
    "--admin-sidebar-font-weight": c.sidebarFontWeight,
    "--admin-sidebar-width": `${c.sidebarWidth}px`,
    "--admin-sidebar-border": c.sidebarBorderRight,
    "--admin-sidebar-shadow": c.sidebarBoxShadow,
    "--admin-menu-px": `${c.menuItemPaddingX}rem`,
    "--admin-menu-py": `${c.menuItemPaddingY}rem`,
    "--admin-menu-spacing": `${c.menuItemSpacing}rem`,
    "--admin-icon-color": c.iconColor,
    "--admin-active-icon-color": c.activeIconColor,

    "--admin-footer-bg": c.footerBg,
    "--admin-footer-text": c.footerTextColor,
    "--admin-footer-font-family": c.footerFontFamily,
    "--admin-footer-font-size": `${c.footerFontSize}rem`,
    "--admin-footer-font-weight": c.footerFontWeight,
    "--admin-footer-height": `${c.footerHeight}px`,
    "--admin-footer-align": c.footerAlignment,

    "--admin-primary": c.primaryColor,
    "--admin-secondary": c.secondaryColor,
    "--admin-accent": c.accentColor,
    "--admin-main-bg": c.mainBg,
    "--admin-main-text": c.mainTextColor,
    "--admin-border-color": c.borderColor,
    "--admin-card-bg": c.cardBg,
    "--admin-button-bg":
      c.buttonBgType === "gradient" ? c.buttonBg : c.buttonBgSolid,
    "--admin-button-hover": c.buttonHoverBg,
    "--admin-button-text": c.buttonTextColor,

    "--admin-font-family": c.globalFontFamily,
    "--admin-base-font-size": `${c.baseFontSize}px`,

    "--admin-border-radius": `${c.borderRadius}px`,
    "--admin-card-radius": `${c.cardRadius}px`,
    "--admin-button-radius": `${c.buttonRadius}px`,
    "--admin-input-radius": `${c.inputRadius}px`,

    "--admin-card-spacing": `${c.cardSpacing}rem`,
    "--admin-section-spacing": `${c.sectionSpacing}rem`,
  };
}

export default AdminThemeProvider;
