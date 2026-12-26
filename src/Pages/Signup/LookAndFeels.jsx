import React, { useState, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box, Card, CardContent, Typography, Button, TextField,
  Select, MenuItem, FormControl, Slider, Divider, Dialog,
  DialogTitle, DialogContent, DialogActions, Chip, Switch,
  FormControlLabel, Tooltip, IconButton,
} from "@mui/material";
import {
  updateCurrentConfig, saveConfig, resetToSaved, resetToDefault,
  DEFAULT_ADMIN_THEME,
} from "../../apis/adminThemeSlice";
import { toast } from "react-toastify";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import SettingsBackupRestoreRoundedIcon from "@mui/icons-material/SettingsBackupRestoreRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import PaletteRoundedIcon from "@mui/icons-material/PaletteRounded";
import TextFieldsRoundedIcon from "@mui/icons-material/TextFieldsRounded";
import ViewSidebarRoundedIcon from "@mui/icons-material/ViewSidebarRounded";
import WebAssetRoundedIcon from "@mui/icons-material/WebAssetRounded";
import SpaceDashboardRoundedIcon from "@mui/icons-material/SpaceDashboardRounded";
import ImageRoundedIcon from "@mui/icons-material/ImageRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import BusinessRoundedIcon from "@mui/icons-material/BusinessRounded";
import LocationCityRoundedIcon from "@mui/icons-material/LocationCityRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import AccountTreeRoundedIcon from "@mui/icons-material/AccountTreeRounded";
import BadgeRoundedIcon from "@mui/icons-material/BadgeRounded";
import ManageAccountsRoundedIcon from "@mui/icons-material/ManageAccountsRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

// ─── Constants ───────────────────────────────────────────────────────────────

const FONT_FAMILIES = [
  { label: "Montserrat", value: "Montserrat, sans-serif" },
  { label: "Roboto", value: "Roboto, sans-serif" },
  { label: "Inter", value: "Inter, sans-serif" },
  { label: "Open Sans", value: "'Open Sans', sans-serif" },
  { label: "Lato", value: "Lato, sans-serif" },
  { label: "Poppins", value: "Poppins, sans-serif" },
  { label: "Raleway", value: "Raleway, sans-serif" },
];

const FONT_WEIGHTS = [
  { label: "Light (300)", value: "300" },
  { label: "Regular (400)", value: "400" },
  { label: "Medium (500)", value: "500" },
  { label: "Semi-Bold (600)", value: "600" },
  { label: "Bold (700)", value: "700" },
  { label: "Extra-Bold (800)", value: "800" },
];

const ALIGN_OPTIONS = [
  { label: "Left", value: "left" },
  { label: "Center", value: "center" },
  { label: "Right", value: "right" },
];

function isValidColor(val) {
  if (!val) return false;
  const s = new Option().style;
  s.color = val;
  return s.color !== "";
}

// ─── Reusable Controls ────────────────────────────────────────────────────────

function SectionCard({ icon, title, children, accent = "#023861" }) {
  return (
    <Card sx={{
      mb: 2.5, borderRadius: "14px",
      border: "1px solid rgba(2,56,97,0.09)",
      boxShadow: "0 2px 12px rgba(2,56,97,0.06)",
      overflow: "visible",
    }}>
      <Box sx={{
        px: 2.5, py: 1.5,
        borderBottom: "1px solid rgba(2,56,97,0.07)",
        display: "flex", alignItems: "center", gap: 1.2,
        background: "linear-gradient(90deg,rgba(2,56,97,0.04),transparent)",
        borderRadius: "14px 14px 0 0",
      }}>
        <Box sx={{
          width: 32, height: 32, borderRadius: "8px",
          background: `linear-gradient(135deg,${accent},#035a96)`,
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>
          {React.cloneElement(icon, { sx: { fontSize: "1rem", color: "#fff" } })}
        </Box>
        <Typography sx={{ fontSize: "0.9rem", fontWeight: 700, color: "#023861" }}>{title}</Typography>
      </Box>
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>{children}</CardContent>
    </Card>
  );
}

function RowLabel({ label, hint }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 0.4 }}>
      <Typography sx={{ fontSize: "0.75rem", fontWeight: 600, color: "#52677a" }}>{label}</Typography>
      {hint && (
        <Tooltip title={hint} placement="top">
          <InfoOutlinedIcon sx={{ fontSize: "0.85rem", color: "#94a3b8", cursor: "help" }} />
        </Tooltip>
      )}
    </Box>
  );
}

function ColorRow({ label, value, onChange, hint }) {
  const [err, setErr] = useState(false);
  const handleChange = (v) => {
    setErr(!isValidColor(v) && v !== "");
    onChange(v);
  };
  const safeHex = value && /^#[0-9a-fA-F]{3,8}$/.test(value) ? value : "#023861";
  return (
    <Box sx={{ mb: 2 }}>
      <RowLabel label={label} hint={hint} />
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Box sx={{ position: "relative", flexShrink: 0 }}>
          <input
            type="color"
            value={safeHex}
            onChange={(e) => handleChange(e.target.value)}
            style={{
              width: 40, height: 40, border: "2px solid rgba(2,56,97,0.15)",
              borderRadius: 8, cursor: "pointer", padding: 2,
              background: "none", display: "block",
            }}
          />
        </Box>
        <TextField
          size="small" fullWidth
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          error={err}
          helperText={err ? "Invalid color value" : ""}
          placeholder="#000000 or rgba()"
          sx={{ "& .MuiOutlinedInput-root": { borderRadius: "8px", fontSize: "0.82rem" } }}
        />
      </Box>
    </Box>
  );
}

function SliderRow({ label, value, min, max, step = 1, unit = "px", onChange, hint }) {
  return (
    <Box sx={{ mb: 2 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.5 }}>
        <RowLabel label={label} hint={hint} />
        <Box sx={{
          bgcolor: "rgba(2,56,97,0.08)", borderRadius: "6px",
          px: 1, py: 0.2, minWidth: 52, textAlign: "center",
        }}>
          <Typography sx={{ fontSize: "0.72rem", color: "#023861", fontWeight: 700 }}>
            {value}{unit}
          </Typography>
        </Box>
      </Box>
      <Slider
        value={Number(value)} min={min} max={max} step={step}
        onChange={(_, v) => onChange(String(v))}
        sx={{
          color: "#035a96", height: 4,
          "& .MuiSlider-thumb": { width: 16, height: 16, boxShadow: "0 2px 6px rgba(2,56,97,0.3)" },
          "& .MuiSlider-track": { borderRadius: 2 },
        }}
      />
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography sx={{ fontSize: "0.65rem", color: "#94a3b8" }}>{min}{unit}</Typography>
        <Typography sx={{ fontSize: "0.65rem", color: "#94a3b8" }}>{max}{unit}</Typography>
      </Box>
    </Box>
  );
}

function SelectRow({ label, value, options, onChange, hint }) {
  return (
    <Box sx={{ mb: 2 }}>
      <RowLabel label={label} hint={hint} />
      <FormControl fullWidth size="small">
        <Select
          value={value} onChange={(e) => onChange(e.target.value)}
          sx={{ borderRadius: "8px", fontSize: "0.82rem" }}
        >
          {options.map((o) => (
            <MenuItem key={o.value} value={o.value} sx={{ fontSize: "0.82rem" }}>{o.label}</MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
}

function GradientToggle({ label, checked, onChange }) {
  return (
    <FormControlLabel
      control={<Switch checked={checked} onChange={(e) => onChange(e.target.checked)} size="small" sx={{ "& .MuiSwitch-switchBase.Mui-checked": { color: "#035a96" }, "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: "#035a96" } }} />}
      label={<Typography sx={{ fontSize: "0.78rem", color: "#52677a" }}>{label}</Typography>}
      sx={{ mb: 1.5, ml: 0 }}
    />
  );
}

function SubDivider({ label }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, my: 2 }}>
      <Box sx={{ flex: 1, height: "1px", bgcolor: "rgba(2,56,97,0.08)" }} />
      <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 0.8, whiteSpace: "nowrap" }}>{label}</Typography>
      <Box sx={{ flex: 1, height: "1px", bgcolor: "rgba(2,56,97,0.08)" }} />
    </Box>
  );
}

// ─── Live Preview ─────────────────────────────────────────────────────────────

function LivePreview({ cfg }) {
  const c = { ...DEFAULT_ADMIN_THEME, ...cfg };
  const headerBg = c.headerBgType === "gradient" ? c.headerBg : c.headerBgSolid;
  const sidebarActiveBg = c.sidebarActiveBgType === "gradient" ? c.sidebarActiveBg : c.sidebarActiveBgSolid;
  const buttonBg = c.buttonBgType === "gradient" ? c.buttonBg : c.buttonBgSolid;
  const logoSizePx = Math.min(Number(c.logoSize), 48);
  const sidebarWidthPx = Math.min(Number(c.sidebarWidth), 155);
  const headerHeightPx = Math.min(Number(c.headerHeight), 58);
  const footerHeightPx = Math.min(Number(c.footerHeight), 34);

  const menuItems = [
    { label: "Dashboard", icon: <DashboardRoundedIcon />, active: false },
    { label: "Add Head Office", icon: <BusinessRoundedIcon />, active: false },
    { label: "Add Zone Office", icon: <LocationCityRoundedIcon />, active: false },
    { label: "Add Company", icon: <ApartmentRoundedIcon />, active: true },
    { label: "Add Department", icon: <AccountTreeRoundedIcon />, active: false },
    { label: "Add Positions", icon: <BadgeRoundedIcon />, active: false },
    { label: "Manage Users", icon: <ManageAccountsRoundedIcon />, active: false },
    { label: "Look & Feels", icon: <AutoAwesomeRoundedIcon />, active: false },
  ];

  return (
    <Box sx={{
      border: "1.5px solid rgba(2,56,97,0.15)", borderRadius: "14px",
      overflow: "hidden", boxShadow: "0 8px 32px rgba(2,56,97,0.13)",
      height: 440, display: "flex", flexDirection: "column",
      background: c.mainBg, userSelect: "none",
    }}>
      {/* Header */}
      <div style={{
        background: headerBg, height: headerHeightPx, minHeight: headerHeightPx,
        display: "flex", alignItems: "center", padding: "0 10px", gap: 8,
        flexShrink: 0,
        justifyContent: c.logoAlignment === "right" ? "space-between" : "flex-start",
      }}>
        {c.logoAlignment !== "right" && (
          <div style={{
            width: logoSizePx, height: logoSizePx, borderRadius: 7,
            background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0, overflow: "hidden",
          }}>
            {c.logoUrl
              ? <img src={c.logoUrl} style={{ width: "100%", height: "100%", objectFit: "contain" }} alt="logo" />
              : <img src="/assets/logo.svg" style={{ width: "80%", height: "80%", objectFit: "contain" }} alt="logo" />
            }
          </div>
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            color: c.headerTextColor, fontFamily: c.headerFontFamily,
            fontSize: "0.72rem", fontWeight: c.headerFontWeight,
            lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
          }}>Oil and Natural Gas Corporation Limited</div>
          <div style={{ color: "rgba(184,217,240,0.85)", fontSize: "0.55rem", letterSpacing: 0.8, marginTop: 1 }}>
            REAL TIME WELL MONITORING SYSTEM
          </div>
        </div>
        {c.logoAlignment === "right" && (
          <div style={{
            width: logoSizePx, height: logoSizePx, borderRadius: 7,
            background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0, overflow: "hidden",
          }}>
            {c.logoUrl
              ? <img src={c.logoUrl} style={{ width: "100%", height: "100%", objectFit: "contain" }} alt="logo" />
              : <img src="/assets/logo.svg" style={{ width: "80%", height: "80%", objectFit: "contain" }} alt="logo" />
            }
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* Sidebar */}
        <div style={{
          width: sidebarWidthPx, minWidth: sidebarWidthPx,
          background: c.sidebarBg,
          borderRight: `1px solid ${c.borderColor}`,
          display: "flex", flexDirection: "column", overflow: "hidden", flexShrink: 0,
        }}>
          <div style={{ padding: "6px 8px", background: headerBg }}>
            <div style={{ fontSize: "0.58rem", fontWeight: 700, color: c.headerTextColor, fontFamily: c.sidebarFontFamily }}>
              Admin Dashboard
            </div>
            <div style={{ fontSize: "0.5rem", color: "rgba(255,255,255,0.6)", fontFamily: c.sidebarFontFamily }}>
              RTMS Administration
            </div>
          </div>
          <div style={{ padding: "4px", flex: 1, overflowY: "hidden" }}>
            {menuItems.map((item, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 4,
                padding: "3px 5px", marginBottom: 1,
                borderRadius: Number(c.borderRadius),
                background: item.active ? sidebarActiveBg : "transparent",
                color: item.active ? c.sidebarActiveText : c.sidebarTextColor,
                fontFamily: c.sidebarFontFamily,
              }}>
                <span style={{ color: item.active ? c.activeIconColor : c.iconColor, display: "flex", flexShrink: 0, fontSize: "0.65rem" }}>
                  {React.cloneElement(item.icon, { sx: { fontSize: "0.65rem" } })}
                </span>
                <span style={{
                  fontSize: "0.55rem", fontWeight: item.active ? 700 : 500,
                  color: "inherit", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, padding: 10, overflow: "hidden", background: c.mainBg }}>
          {/* Page title */}
          <div style={{ fontSize: "0.7rem", fontWeight: 700, color: c.primaryColor, marginBottom: 6, fontFamily: c.globalFontFamily }}>
            Company Setup
          </div>
          {/* Summary cards row */}
          <div style={{ display: "flex", gap: 5, marginBottom: 6 }}>
            {["Organizations", "Companies", "Departments"].map((t, i) => (
              <div key={i} style={{
                flex: 1, background: c.cardBg,
                borderRadius: Number(c.cardRadius),
                border: `1px solid ${c.borderColor}`,
                padding: "5px 6px",
              }}>
                <div style={{ fontSize: "0.48rem", color: c.mainTextColor, fontFamily: c.globalFontFamily, opacity: 0.7 }}>{t}</div>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, color: c.primaryColor, fontFamily: c.globalFontFamily }}>{i + 1}</div>
              </div>
            ))}
          </div>
          {/* Form card */}
          <div style={{
            background: c.cardBg, borderRadius: Number(c.cardRadius),
            border: `1px solid ${c.borderColor}`, padding: 7, marginBottom: 5,
          }}>
            <div style={{ fontSize: "0.58rem", color: c.mainTextColor, fontFamily: c.globalFontFamily, marginBottom: 4, fontWeight: 600 }}>
              Company Information
            </div>
            <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
              {["Company Name", "Tax ID"].map((p, i) => (
                <div key={i} style={{
                  flex: 1, height: 16, background: "rgba(2,56,97,0.05)",
                  borderRadius: Number(c.inputRadius),
                  border: `1px solid ${c.borderColor}`,
                  display: "flex", alignItems: "center", paddingLeft: 4,
                }}>
                  <span style={{ fontSize: "0.45rem", color: c.mainTextColor, opacity: 0.5 }}>{p}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <div style={{
                background: buttonBg, borderRadius: Number(c.buttonRadius),
                padding: "2px 7px", fontSize: "0.5rem",
                color: c.buttonTextColor, fontWeight: 700, fontFamily: c.globalFontFamily,
              }}>Add Company</div>
            </div>
          </div>
          {/* Table card */}
          <div style={{
            background: c.cardBg, borderRadius: Number(c.cardRadius),
            border: `1px solid ${c.borderColor}`, overflow: "hidden",
          }}>
            <div style={{ background: headerBg, padding: "3px 6px", display: "flex", gap: 6 }}>
              {["#", "Company", "Address", "Action"].map((h) => (
                <span key={h} style={{ fontSize: "0.48rem", color: "rgba(255,255,255,0.9)", fontWeight: 700, flex: h === "Address" ? 2 : 1 }}>{h}</span>
              ))}
            </div>
            {["TATA Steel Ltd", "Reliance Industries"].map((r, i) => (
              <div key={i} style={{
                display: "flex", gap: 6, padding: "3px 6px",
                borderBottom: `1px solid ${c.borderColor}`,
                background: i % 2 === 0 ? c.cardBg : `${c.mainBg}`,
              }}>
                {[String(i + 1), r, "Industrial Area, Delhi", "Edit"].map((cell, j) => (
                  <span key={j} style={{ fontSize: "0.48rem", color: c.mainTextColor, flex: j === 2 ? 2 : 1, fontFamily: c.globalFontFamily }}>{cell}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        background: c.footerBg, height: footerHeightPx, minHeight: footerHeightPx,
        display: "flex", alignItems: "center",
        justifyContent: c.footerAlignment || "center",
        padding: "0 10px", flexShrink: 0,
      }}>
        <span style={{
          color: c.footerTextColor, fontFamily: c.footerFontFamily,
          fontSize: "0.52rem", fontWeight: c.footerFontWeight,
        }}>
          Foxboro Instrument company: All Right Reserved &nbsp;|&nbsp; Best display resolution [ 1920*1080 ]
        </span>
      </div>
    </Box>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

function LookAndFeels() {
  const dispatch = useDispatch();
  const { savedConfig, currentConfig, isDirty } = useSelector((s) => s.adminTheme);
  const cfg = currentConfig;
  const [discardDialog, setDiscardDialog] = useState(false);
  const logoInputRef = useRef(null);

  const set = useCallback((key, val) => dispatch(updateCurrentConfig({ [key]: val })), [dispatch]);

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/jpg", "image/svg+xml", "image/webp"].includes(file.type)) {
      toast.error("Only PNG, JPG, SVG or WebP files are allowed."); return;
    }
    if (file.size > 2 * 1024 * 1024) { toast.error("Logo must be under 2MB."); return; }
    set("logoUrl", URL.createObjectURL(file));
  };

  const handleSave = () => {
    const colorFields = ["headerBgSolid","headerTextColor","sidebarBg","sidebarTextColor",
      "sidebarActiveBgSolid","sidebarActiveText","footerBg","footerTextColor",
      "primaryColor","secondaryColor","accentColor","mainBg","mainTextColor",
      "cardBg","buttonBgSolid","buttonTextColor","iconColor","activeIconColor"];
    for (const f of colorFields) {
      if (cfg[f] && !isValidColor(cfg[f])) { toast.error(`Invalid color value for: ${f}`); return; }
    }
    dispatch(saveConfig());
    toast.success("Design configuration saved successfully!");
  };

  const handleReset = () => { dispatch(resetToSaved()); toast.info("Restored last saved design."); };
  const handleResetToDefault = () => { dispatch(resetToDefault()); toast.info("Default design restored. Click Save Changes to apply."); };
  const handleDiscard = () => { dispatch(resetToSaved()); setDiscardDialog(false); };

  return (
    <>
      {/* ── Page Header ── */}
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 2 }}>
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 0.5 }}>
              <Box sx={{ width: 36, height: 36, borderRadius: "10px", background: "linear-gradient(135deg,#023861,#035a96)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <TuneRoundedIcon sx={{ fontSize: "1.2rem", color: "#fff" }} />
              </Box>
              <Typography sx={{ fontSize: { xs: "1.3rem", sm: "1.55rem" }, fontWeight: 800, color: "#023861", letterSpacing: -0.3 }}>
                Look &amp; Feels
              </Typography>
            </Box>
            <Typography sx={{ fontSize: "0.82rem", color: "#718096", ml: 0.5 }}>
              Customize the visual appearance of the Admin Dashboard. Changes apply only to the Admin area.
            </Typography>
          </Box>

          {/* Action Bar */}
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", alignItems: "center" }}>
            {isDirty && (
              <Chip
                label="Unsaved changes"
                size="small"
                sx={{ bgcolor: "#fff3e0", color: "#e65100", fontWeight: 700, fontSize: "0.72rem", border: "1px solid #ffcc80" }}
              />
            )}
            <Tooltip title="Discard unsaved changes and restore last saved design">
              <span>
                <Button size="small" variant="outlined" startIcon={<SettingsBackupRestoreRoundedIcon />}
                  onClick={handleReset} disabled={!isDirty}
                  sx={{ borderColor: "#94a3b8", color: "#52677a", textTransform: "none", borderRadius: "8px", fontWeight: 600, fontSize: "0.8rem", "&:hover": { borderColor: "#023861", color: "#023861" } }}>
                  Reset
                </Button>
              </span>
            </Tooltip>
            <Tooltip title="Restore original RTMS Admin appearance">
              <Button size="small" variant="outlined" startIcon={<RestartAltRoundedIcon />}
                onClick={handleResetToDefault}
                sx={{ borderColor: "#94a3b8", color: "#52677a", textTransform: "none", borderRadius: "8px", fontWeight: 600, fontSize: "0.8rem", "&:hover": { borderColor: "#023861", color: "#023861" } }}>
                Reset to Default
              </Button>
            </Tooltip>
            <Tooltip title="Discard all unsaved changes">
              <span>
                <Button size="small" variant="outlined" startIcon={<CloseRoundedIcon />}
                  onClick={() => isDirty ? setDiscardDialog(true) : null} disabled={!isDirty}
                  sx={{ borderColor: "#fca5a5", color: "#dc2626", textTransform: "none", borderRadius: "8px", fontWeight: 600, fontSize: "0.8rem", "&:hover": { borderColor: "#dc2626", bgcolor: "#fff5f5" } }}>
                  Cancel
                </Button>
              </span>
            </Tooltip>
            <Button size="small" variant="contained" startIcon={<SaveRoundedIcon />}
              onClick={handleSave}
              sx={{ background: "linear-gradient(90deg,#023861,#035a96)", borderRadius: "8px", textTransform: "none", fontWeight: 700, fontSize: "0.8rem", px: 2, boxShadow: "0 4px 14px rgba(2,56,97,0.3)", "&:hover": { background: "linear-gradient(90deg,#011f3d,#023861)" } }}>
              Save Changes
            </Button>
          </Box>
        </Box>

        {/* Divider */}
        <Box sx={{ mt: 2.5, height: "1px", bgcolor: "rgba(2,56,97,0.08)" }} />
      </Box>

      {/* ── Two-column layout ── */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1fr 400px", xl: "1fr 440px" }, gap: 3, alignItems: "start" }}>

        {/* ── LEFT: Settings ── */}
        <Box>

          {/* GENERAL SETTINGS */}
          <SectionCard icon={<PaletteRoundedIcon />} title="General Settings">
            <SubDivider label="Colors" />
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: "0 20px" }}>
              <ColorRow label="Primary Color" value={cfg.primaryColor} onChange={(v) => set("primaryColor", v)} hint="Main brand color used across the admin" />
              <ColorRow label="Secondary Color" value={cfg.secondaryColor} onChange={(v) => set("secondaryColor", v)} />
              <ColorRow label="Main Background" value={cfg.mainBg} onChange={(v) => set("mainBg", v)} />
              <ColorRow label="Main Text Color" value={cfg.mainTextColor} onChange={(v) => set("mainTextColor", v)} />
              <ColorRow label="Card Background" value={cfg.cardBg} onChange={(v) => set("cardBg", v)} />
              <ColorRow label="Border Color" value={cfg.borderColor} onChange={(v) => set("borderColor", v)} hint="Supports rgba() values" />
            </Box>

            <SubDivider label="Typography" />
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: "0 20px" }}>
              <SelectRow label="Global Font Family" value={cfg.globalFontFamily} options={FONT_FAMILIES} onChange={(v) => set("globalFontFamily", v)} />
              <Box>
                <SliderRow label="Base Font Size" value={cfg.baseFontSize} min={10} max={20} unit="px" onChange={(v) => set("baseFontSize", v)} />
              </Box>
            </Box>

            <SubDivider label="Shape" />
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: "0 20px" }}>
              <SliderRow label="Global Border Radius" value={cfg.borderRadius} min={0} max={24} unit="px" onChange={(v) => set("borderRadius", v)} />
              <SliderRow label="Card Radius" value={cfg.cardRadius} min={0} max={32} unit="px" onChange={(v) => set("cardRadius", v)} />
              <SliderRow label="Button Radius" value={cfg.buttonRadius} min={0} max={32} unit="px" onChange={(v) => set("buttonRadius", v)} />
              <SliderRow label="Input Radius" value={cfg.inputRadius} min={0} max={20} unit="px" onChange={(v) => set("inputRadius", v)} />
            </Box>
          </SectionCard>

          {/* HEADER SETTINGS */}
          <SectionCard icon={<WebAssetRoundedIcon />} title="Header Settings" accent="#1565c0">
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: "0 20px" }}>
              <ColorRow label="Header Background" value={cfg.headerBgSolid} onChange={(v) => set("headerBgSolid", v)} />
              <ColorRow label="Header Text Color" value={cfg.headerTextColor} onChange={(v) => set("headerTextColor", v)} />
            </Box>
            <GradientToggle label="Use gradient background" checked={cfg.headerBgType === "gradient"} onChange={(v) => set("headerBgType", v ? "gradient" : "solid")} />
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: "0 20px" }}>
              <SelectRow label="Font Family" value={cfg.headerFontFamily} options={FONT_FAMILIES} onChange={(v) => set("headerFontFamily", v)} />
              <SelectRow label="Font Weight" value={cfg.headerFontWeight} options={FONT_WEIGHTS} onChange={(v) => set("headerFontWeight", v)} />
              <SliderRow label="Font Size" value={cfg.headerFontSize} min={0.8} max={2.5} step={0.05} unit="rem" onChange={(v) => set("headerFontSize", v)} />
              <SliderRow label="Header Height" value={cfg.headerHeight} min={48} max={120} unit="px" onChange={(v) => set("headerHeight", v)} />
            </Box>
          </SectionCard>

          {/* SIDEBAR SETTINGS */}
          <SectionCard icon={<ViewSidebarRoundedIcon />} title="Sidebar Settings" accent="#2e7d32">
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: "0 20px" }}>
              <ColorRow label="Sidebar Background" value={cfg.sidebarBg} onChange={(v) => set("sidebarBg", v)} />
              <ColorRow label="Sidebar Text Color" value={cfg.sidebarTextColor} onChange={(v) => set("sidebarTextColor", v)} />
              <ColorRow label="Active Menu Background" value={cfg.sidebarActiveBgSolid} onChange={(v) => set("sidebarActiveBgSolid", v)} />
              <ColorRow label="Active Menu Text" value={cfg.sidebarActiveText} onChange={(v) => set("sidebarActiveText", v)} />
              <ColorRow label="Hover Background" value={cfg.sidebarHoverBg} onChange={(v) => set("sidebarHoverBg", v)} hint="Supports rgba()" />
              <ColorRow label="Icon Color" value={cfg.iconColor} onChange={(v) => set("iconColor", v)} />
              <ColorRow label="Active Icon Color" value={cfg.activeIconColor} onChange={(v) => set("activeIconColor", v)} />
            </Box>
            <GradientToggle label="Use gradient active menu" checked={cfg.sidebarActiveBgType === "gradient"} onChange={(v) => set("sidebarActiveBgType", v ? "gradient" : "solid")} />
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: "0 20px" }}>
              <SelectRow label="Font Family" value={cfg.sidebarFontFamily} options={FONT_FAMILIES} onChange={(v) => set("sidebarFontFamily", v)} />
              <SelectRow label="Font Weight" value={cfg.sidebarFontWeight} options={FONT_WEIGHTS} onChange={(v) => set("sidebarFontWeight", v)} />
              <SliderRow label="Font Size" value={cfg.sidebarFontSize} min={0.7} max={1.4} step={0.05} unit="rem" onChange={(v) => set("sidebarFontSize", v)} />
              <SliderRow label="Sidebar Width" value={cfg.sidebarWidth} min={180} max={340} unit="px" onChange={(v) => set("sidebarWidth", v)} />
              <SliderRow label="Menu Padding X" value={cfg.menuItemPaddingX} min={0.5} max={3} step={0.1} unit="rem" onChange={(v) => set("menuItemPaddingX", v)} />
              <SliderRow label="Menu Padding Y" value={cfg.menuItemPaddingY} min={0.3} max={2} step={0.05} unit="rem" onChange={(v) => set("menuItemPaddingY", v)} />
              <SliderRow label="Menu Item Spacing" value={cfg.menuItemSpacing} min={0} max={1} step={0.05} unit="rem" onChange={(v) => set("menuItemSpacing", v)} />
            </Box>
          </SectionCard>

          {/* FOOTER SETTINGS */}
          <SectionCard icon={<SpaceDashboardRoundedIcon />} title="Footer Settings" accent="#6a1b9a">
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: "0 20px" }}>
              <ColorRow label="Footer Background" value={cfg.footerBg} onChange={(v) => set("footerBg", v)} />
              <ColorRow label="Footer Text Color" value={cfg.footerTextColor} onChange={(v) => set("footerTextColor", v)} />
              <SelectRow label="Font Family" value={cfg.footerFontFamily} options={FONT_FAMILIES} onChange={(v) => set("footerFontFamily", v)} />
              <SelectRow label="Font Weight" value={cfg.footerFontWeight} options={FONT_WEIGHTS} onChange={(v) => set("footerFontWeight", v)} />
              <SliderRow label="Font Size" value={cfg.footerFontSize} min={0.6} max={1.2} step={0.025} unit="rem" onChange={(v) => set("footerFontSize", v)} />
              <SliderRow label="Footer Height" value={cfg.footerHeight} min={28} max={80} unit="px" onChange={(v) => set("footerHeight", v)} />
              <SelectRow label="Text Alignment" value={cfg.footerAlignment} options={ALIGN_OPTIONS} onChange={(v) => set("footerAlignment", v)} />
            </Box>
          </SectionCard>

          {/* LOGO SETTINGS */}
          <SectionCard icon={<ImageRoundedIcon />} title="Logo Settings" accent="#c62828">
            {/* <Box sx={{ display: "flex", alignItems: "center", gap: 2.5, mb: 2.5, p: 2, bgcolor: "#f8fbfd", borderRadius: "10px", border: "1px dashed rgba(2,56,97,0.2)" }}> */}
              {/* <Box sx={{ width: 80, height: 80, borderRadius: "10px", bgcolor: "#e8f0f7", border: "2px solid rgba(2,56,97,0.15)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
                {cfg.logoUrl
                  ? <img src={cfg.logoUrl} style={{ width: "100%", height: "100%", objectFit: "contain" }} alt="logo" />
                  : <ImageRoundedIcon sx={{ fontSize: "2.2rem", color: "#035a96" }} />
                }
              </Box> */}
              {/* <Box>
                <Typography sx={{ fontSize: "0.85rem", fontWeight: 700, color: "#023861", mb: 0.3 }}>Admin Logo</Typography>
                <Typography sx={{ fontSize: "0.72rem", color: "#718096", mb: 1.2 }}>PNG, JPG, SVG or WebP · Max 2MB · Recommended 200×200px</Typography>
                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                  <input ref={logoInputRef} type="file" accept="image/png,image/jpeg,image/jpg,image/svg+xml,image/webp" hidd  en onChange={handleLogoUpload} />
                  <Button size="small" variant="contained" startIcon={<CloudUploadOutlinedIcon />}
                    onClick={() => logoInputRef.current.click()}
                    sx={{ background: "linear-gradient(90deg,#023861,#035a96)", textTransform: "none", fontWeight: 600, borderRadius: "7px", fontSize: "0.78rem", boxShadow: "none" }}>
                    Upload Logo
                  </Button>
                  {cfg.logoUrl && (
                    <Button size="small" variant="outlined" startIcon={<DeleteOutlineRoundedIcon />}
                      onClick={() => set("logoUrl", "")}
                      sx={{ borderColor: "#fca5a5", color: "#dc2626", textTransform: "none", fontWeight: 600, borderRadius: "7px", fontSize: "0.78rem" }}>
                      Remove
                    </Button>
                  )}
                </Box>
              </Box> */}
            {/* </Box> */}
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: "0 20px" }}>
              <SliderRow label="Logo Size" value={cfg.logoSize} min={32} max={120} unit="px" onChange={(v) => set("logoSize", v)} />
              <SelectRow label="Logo Alignment" value={cfg.logoAlignment} options={ALIGN_OPTIONS} onChange={(v) => set("logoAlignment", v)} />
            </Box>
          </SectionCard>

          {/* BUTTON & COMPONENT SETTINGS */}
          <SectionCard icon={<TuneRoundedIcon />} title="Button & Component Settings" accent="#e65100">
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: "0 20px" }}>
              <ColorRow label="Button Background" value={cfg.buttonBgSolid} onChange={(v) => set("buttonBgSolid", v)} />
              <ColorRow label="Button Text Color" value={cfg.buttonTextColor} onChange={(v) => set("buttonTextColor", v)} />
            </Box>
            <GradientToggle label="Use gradient buttons" checked={cfg.buttonBgType === "gradient"} onChange={(v) => set("buttonBgType", v ? "gradient" : "solid")} />
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: "0 20px" }}>
              <SliderRow label="Button Border Radius" value={cfg.buttonRadius} min={0} max={32} unit="px" onChange={(v) => set("buttonRadius", v)} />
              <SliderRow label="Card Border Radius" value={cfg.cardRadius} min={0} max={32} unit="px" onChange={(v) => set("cardRadius", v)} />
              <SliderRow label="Input Border Radius" value={cfg.inputRadius} min={0} max={20} unit="px" onChange={(v) => set("inputRadius", v)} />
              <ColorRow label="Border Color" value={cfg.borderColor} onChange={(v) => set("borderColor", v)} hint="Supports rgba()" />
            </Box>
            <SubDivider label="Spacing" />
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: "0 20px" }}>
              <SliderRow label="Card Spacing" value={cfg.cardSpacing} min={1} max={5} step={0.25} unit="rem" onChange={(v) => set("cardSpacing", v)} />
              <SliderRow label="Section Spacing" value={cfg.sectionSpacing} min={1} max={6} step={0.25} unit="rem" onChange={(v) => set("sectionSpacing", v)} />
            </Box>
          </SectionCard>

        </Box>

        {/* ── RIGHT: Live Preview (sticky) ── */}
        <Box sx={{ position: { lg: "sticky" }, top: { lg: 24 } }}>
          <Box sx={{ 
            display: "flex", alignItems: "center", justifyContent: "space-between",
            mb: 1.5,
          }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <VisibilityRoundedIcon sx={{ fontSize: "1rem", color: "#035a96" }} />
              <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#035a96", textTransform: "uppercase", letterSpacing: 0.8 }}>
                Live Preview
              </Typography>
            </Box>
            {isDirty
              ? <Chip label="● Live" size="small" sx={{ bgcolor: "#e8f5e9", color: "#2e7d32", fontWeight: 700, fontSize: "0.68rem", height: 20, border: "1px solid #a5d6a7" }} />
              : <Chip label="Saved" size="small" sx={{ bgcolor: "#e3f2fd", color: "#1565c0", fontWeight: 700, fontSize: "0.68rem", height: 20, border: "1px solid #90caf9" }} />
            }
          </Box>

          <LivePreview cfg={cfg} />

          <Typography sx={{ fontSize: "0.68rem", color: "#94a3b8", mt: 1.2, textAlign: "center" }}>
            Preview updates instantly · Changes apply to Admin Dashboard only
          </Typography>

          {/* Quick color swatches summary */}
          <Box sx={{ mt: 2, p: 1.5, bgcolor: "#fff", borderRadius: "10px", border: "1px solid rgba(2,56,97,0.08)" }}>
            <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#52677a", mb: 1, textTransform: "uppercase", letterSpacing: 0.6 }}>
              Active Color Palette
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
              {[
                { label: "Primary", val: cfg.primaryColor },
                { label: "Secondary", val: cfg.secondaryColor },
                { label: "Header", val: cfg.headerBgSolid },
                { label: "Sidebar", val: cfg.sidebarBg },
                { label: "Footer", val: cfg.footerBg },
                { label: "Card", val: cfg.cardBg },
                { label: "Button", val: cfg.buttonBgSolid },
              ].map((s) => (
                <Tooltip key={s.label} title={`${s.label}: ${s.val}`} placement="top">
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, cursor: "default" }}>
                    <Box sx={{
                      width: 18, height: 18, borderRadius: "4px",
                      background: s.val,
                      border: "1.5px solid rgba(0,0,0,0.1)",
                      flexShrink: 0,
                    }} />
                    <Typography sx={{ fontSize: "0.62rem", color: "#64748b" }}>{s.label}</Typography>
                  </Box>
                </Tooltip>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>

      {/* ── Discard Dialog ── */}
      <Dialog open={discardDialog} onClose={() => setDiscardDialog(false)} maxWidth="xs" fullWidth
        PaperProps={{ sx: { borderRadius: "14px" } }}>
        <DialogTitle sx={{ fontSize: "1rem", fontWeight: 700, color: "#023861", pb: 1 }}>
          Discard unsaved changes?
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ fontSize: "0.85rem", color: "#52677a", lineHeight: 1.6 }}>
            All unsaved design changes will be lost and the last saved design will be restored.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button onClick={() => setDiscardDialog(false)} variant="outlined"
            sx={{ borderColor: "#94a3b8", color: "#52677a", textTransform: "none", borderRadius: "8px", fontWeight: 600 }}>
            Keep Editing
          </Button>
          <Button onClick={handleDiscard} variant="contained"
            sx={{ background: "#dc2626", borderRadius: "8px", textTransform: "none", fontWeight: 700, "&:hover": { background: "#b91c1c" } }}>
            Discard Changes
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default LookAndFeels;
