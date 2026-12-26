import React, { useState } from "react";
import {
  Box, Card, CardContent, Typography, Button, TextField,
  FormControl, InputLabel, Select, MenuItem, IconButton,
  Tooltip, Dialog, DialogTitle, DialogContent, DialogActions,
  Switch, FormControlLabel, Divider, InputAdornment,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CancelRoundedIcon from "@mui/icons-material/CancelRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import WifiRoundedIcon from "@mui/icons-material/WifiRounded";
import BlockRoundedIcon from "@mui/icons-material/BlockRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";

const primaryButton = {
  background: "linear-gradient(90deg, #023861, #035a96)",
  borderRadius: "8px",
  fontWeight: 700,
  textTransform: "none",
  px: 2.5,
  boxShadow: "0 4px 12px rgba(2,56,97,0.25)",
  "&:hover": { background: "linear-gradient(90deg, #011f3d, #023861)" },
};

const INITIAL_SERVERS = [
  {
    id: 1,
    name: "Rtms server for oil & gas",
    dbName: "rtms_prod", dbType: "PostgreSQL",
    baseUrl: "https://rtms.abcoil.local", authKey: "ak_prod_abc",
    host: "192.168.10.25", port: "443",
    userId: "rtms_admin", password: "••••••••", certificate: null,
    status: "Active", lastCheck: "2 mins ago",
  },
  {
    id: 2,
    name: "OIL Central Server",
    dbName: "rtms_central", dbType: "SQL Server",
    baseUrl: "https://rtms.oil.central", authKey: "ak_oil_xyz",
    host: "10.20.10.10", port: "443",
    userId: "sa_rtms", password: "••••••••", certificate: null,
    status: "Active", lastCheck: "5 mins ago",
  },
  {
    id: 3,
    name: "Test Server",
    dbName: "rtms_test", dbType: "MySQL",
    baseUrl: "http://cloud.example.com:8080", authKey: "ak_test_123",
    host: "cloud.example.com", port: "8080",
    userId: "rtms_test", password: "••••••••", certificate: null,
    status: "Offline", lastCheck: "1 hour ago",
  },
  {
    id: 4,
    name: "ONGC Backup Server",
    dbName: "rtms_backup", dbType: "Oracle",
    baseUrl: "https://backup.ongc.rtms", authKey: "ak_ongc_bkp",
    host: "172.16.5.50", port: "443",
    userId: "rtms_bkp", password: "••••••••", certificate: null,
    status: "Inactive", lastCheck: "3 hours ago",
  },
];

const EMPTY_FORM = {
  dbName: "", dbType: "", baseUrl: "", authKey: "",
  host: "", port: "", userId: "", password: "", certificate: null,
  isDefault: false, lastCheck: "Just now", status: "Active",
};

const STATUS_CFG = {
  Active:   { bg: "#e8f5e9", color: "#2e7d32", dot: "#43a047" },
  Offline:  { bg: "#ffebee", color: "#c62828", dot: "#e53935" },
  Inactive: { bg: "#f1f5f9", color: "#64748b", dot: "#94a3b8" },
  Error:    { bg: "#fff3e0", color: "#e65100", dot: "#fb8c00" },
};

function StatusBadge({ status }) {
  const cfg = STATUS_CFG[status] || STATUS_CFG.Inactive;
  return (
    <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.6, bgcolor: cfg.bg, color: cfg.color, borderRadius: "20px", px: 1.2, py: 0.4, fontSize: "0.72rem", fontWeight: 700 }}>
      <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: cfg.dot, flexShrink: 0 }} />
      {status}
    </Box>
  );
}

function SectionLabel({ label }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5, mt: 2 }}>
      <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: "#035a96", textTransform: "uppercase", letterSpacing: 0.8 }}>{label}</Typography>
      <Box sx={{ flex: 1, height: "1px", bgcolor: "rgba(2,56,97,0.1)" }} />
    </Box>
  );
}

function FieldRow({ label, value, masked }) {
  return (
    <Box sx={{ display: "flex", py: 0.8, borderBottom: "1px solid #f1f5f9" }}>
      <Typography sx={{ fontSize: "0.78rem", color: "#94a3b8", fontWeight: 600, minWidth: 160 }}>{label}</Typography>
      <Typography sx={{ fontSize: "0.82rem", color: "#1e293b", fontWeight: 500 }}>{masked ? "••••••••••••" : (value || "—")}</Typography>
    </Box>
  );
}

function ServerFormModal({ open, onClose, onSave, initial, mode }) {
  const [form, setForm] = useState(initial || EMPTY_FORM);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);

  React.useEffect(() => { setForm(initial || EMPTY_FORM); setTestResult(null); }, [initial, open]);

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleTest = () => {
    setTesting(true); setTestResult(null);
    setTimeout(() => { setTesting(false); setTestResult("success"); }, 1800);
  };

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "9px", fontSize: "0.85rem",
      "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#035a96" },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#023861", borderWidth: 2 },
    },
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: "16px", maxHeight: "92vh" } }}>
      <DialogTitle sx={{ background: "linear-gradient(135deg,#023861,#035a96)", color: "#fff", py: 2, px: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <StorageRoundedIcon sx={{ fontSize: "1.4rem" }} />
            <Box>
              <Typography sx={{ fontWeight: 700, fontSize: "1rem" }}>{mode === "edit" ? "Edit Server" : "Add New Server"}</Typography>
              {/* <Typography sx={{ fontSize: "0.72rem", opacity: 0.75 }}>Configure RTMS server connection</Typography> */}
            </Box>
          </Box>
          <IconButton onClick={onClose} sx={{ color: "#fff", p: 0.5 }}><CancelRoundedIcon /></IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ p: 3, pt: 5, pb: 3, bgcolor: "#f8fafc", overflowY: "auto" }}>
        <Box sx={{ pt: 3.5 }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
          <TextField label="Database Name" size="small" value={form.dbName} onChange={(e) => set("dbName", e.target.value)} sx={inputSx} inputProps={{ "aria-label": "Database Name" }} />
          <FormControl size="small" sx={inputSx}>
            <InputLabel>Database Type</InputLabel>
            <Select label="Database Type" value={form.dbType} onChange={(e) => set("dbType", e.target.value)}>
              {["MySQL"].map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
            </Select>
          </FormControl>
          <TextField label="Base URL" size="small" placeholder="https://rtms.company.local" value={form.baseUrl} onChange={(e) => set("baseUrl", e.target.value)} sx={inputSx} inputProps={{ "aria-label": "Base URL" }} />
          <TextField label="Auth Key" size="small" value={form.authKey} onChange={(e) => set("authKey", e.target.value)} sx={inputSx} inputProps={{ "aria-label": "Auth Key" }} InputProps={{ endAdornment: <InputAdornment position="end"><LockOutlinedIcon sx={{ fontSize: "1rem", color: "#94a3b8" }} /></InputAdornment> }} />
          <TextField label="IP Address" size="small" placeholder="192.168.10.25" value={form.host} onChange={(e) => set("host", e.target.value)} sx={inputSx} inputProps={{ "aria-label": "IP Address" }} />
          <TextField label="PORT No" size="small" placeholder="443" value={form.port} onChange={(e) => set("port", e.target.value)} sx={inputSx} inputProps={{ "aria-label": "PORT No" }} />
          <TextField label="User Id" size="small" value={form.userId} onChange={(e) => set("userId", e.target.value)} sx={inputSx} inputProps={{ "aria-label": "User Id" }} />
          <TextField label="Password" size="small" type="password" value={form.password} onChange={(e) => set("password", e.target.value)} sx={inputSx} inputProps={{ "aria-label": "Password" }} InputProps={{ endAdornment: <InputAdornment position="end"><LockOutlinedIcon sx={{ fontSize: "1rem", color: "#94a3b8" }} /></InputAdornment> }} />
        </Box>

        {testResult === "success" && (
          <Box sx={{ mt: 2, p: 1.5, bgcolor: "#e8f5e9", borderRadius: "10px", border: "1px solid #a5d6a7", display: "flex", alignItems: "center", gap: 1 }}>
            <CheckCircleRoundedIcon sx={{ color: "#2e7d32", fontSize: "1.1rem" }} />
            <Typography sx={{ fontSize: "0.83rem", fontWeight: 700, color: "#2e7d32" }}>✓ Connection Successful</Typography>
          </Box>
        )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 3, borderTop: "1px solid #f0f4f8", gap: 1, display: "flex", alignItems: "center" }}>
        <Button variant="outlined" component="label" startIcon={<CloudUploadOutlinedIcon />}
          sx={{ borderColor: "#035a96", color: "#035a96", textTransform: "none", fontWeight: 600, borderRadius: "8px", fontSize: "0.82rem" }}>
          {form.certificate ? form.certificate.name : "Upload Certificate"}
          <input type="file" hidden onChange={(e) => set("certificate", e.target.files[0])} />
        </Button>
        <Button variant="outlined" onClick={handleTest} disabled={testing}
          startIcon={<WifiRoundedIcon />}
          sx={{ borderColor: "#035a96", color: "#035a96", textTransform: "none", fontWeight: 600, borderRadius: "8px" }}>
          {testing ? "Testing..." : "Test Connection"}
        </Button>
        <IconButton sx={{ color: "#7c3aed", "&:hover": { bgcolor: "#ede9fe" }, borderRadius: "8px", border: "1px solid #7c3aed", p: "7px" }}>
          <LockOutlinedIcon sx={{ fontSize: "1.2rem" }} />
        </IconButton>
        <Box sx={{ flex: 1 }} />
        {/* <Button onClick={onClose} sx={{ textTransform: "none", color: "#64748b", fontWeight: 600 }}>Cancel</Button> */}
        <Button variant="contained" onClick={() => onSave(form)} sx={primaryButton}>
          {mode === "edit" ? "Save Changes" : "Add Server"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

function ViewModal({ open, onClose, server }) {
  if (!server) return null;
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: "16px", maxHeight: "90vh" } }}>
      <DialogTitle sx={{ background: "linear-gradient(135deg,#023861,#035a96)", color: "#fff", py: 2, px: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <StorageRoundedIcon sx={{ fontSize: "1.3rem" }} />
            <Box>
              <Typography sx={{ fontWeight: 700, fontSize: "0.98rem" }}>{server.name}</Typography>
              <Typography sx={{ fontSize: "0.7rem", opacity: 0.75 }}>{server.code}</Typography>
            </Box>
          </Box>
          <IconButton onClick={onClose} sx={{ color: "#fff", p: 0.5 }}><CancelRoundedIcon /></IconButton>
        </Box>
      </DialogTitle>
      <DialogContent sx={{ p: 3, bgcolor: "#f8fafc" }}>
        <SectionLabel label="Basic Information" />
        <FieldRow label="Server Name" value={server.name} />
        <FieldRow label="Server Code" value={server.code} />
        <FieldRow label="Server Type" value={server.type} />
        <FieldRow label="Purpose" value={server.purpose} />
        <FieldRow label="Status" value={server.status} />

        <SectionLabel label="Server Connection" />
        <FieldRow label="Protocol" value={server.protocol} />
        <FieldRow label="Host / IP" value={server.host} />
        <FieldRow label="Port" value={server.port} />
        <FieldRow label="Base URL" value={server.baseUrl} />
        <FieldRow label="API Version" value={server.apiVersion} />
        <FieldRow label="Timeout" value={server.timeout ? `${server.timeout}s` : ""} />

        <SectionLabel label="Database Configuration" />
        <FieldRow label="Database Type" value={server.dbType} />
        <FieldRow label="Database Host" value={server.dbHost} />
        <FieldRow label="Database Port" value={server.dbPort} />
        <FieldRow label="Database Name" value={server.dbName} />
        <FieldRow label="Database Username" value={server.dbUser} />
        <FieldRow label="Database Password" masked />
        <FieldRow label="SSL Mode" value={server.sslMode} />

        <SectionLabel label="Organization Assignment" />
        <FieldRow label="Organization" value={server.org} />
        <FieldRow label="Ownership Type" value={server.ownershipType} />
        <FieldRow label="Data Residency" value={server.dataResidency} />
        <FieldRow label="Primary Server" value={server.primaryServer ? "Yes" : "No"} />

        <SectionLabel label="Authentication" />
        <FieldRow label="Auth Type" value={server.authType} />
        <FieldRow label="API Key" value={server.apiKey} />
        <FieldRow label="API Secret" masked />
        <FieldRow label="Token Expiry" value={server.tokenExpiry ? `${server.tokenExpiry}s` : ""} />
        <FieldRow label="Auto Refresh" value={server.autoRefresh ? "Enabled" : "Disabled"} />

        <SectionLabel label="Security" />
        <FieldRow label="HTTPS Enabled" value={server.httpsEnabled ? "Yes" : "No"} />
        <FieldRow label="SSL Verification" value={server.sslVerification ? "Yes" : "No"} />
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2, borderTop: "1px solid #f0f4f8" }}>
        <Button onClick={onClose} sx={{ textTransform: "none", color: "#64748b", fontWeight: 600 }}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}

function DeleteModal({ open, onClose, onConfirm, serverName }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: "16px" } }}>
      <DialogTitle sx={{ pt: 3, pb: 1, textAlign: "center" }}>
        <Box sx={{ width: 56, height: 56, borderRadius: "50%", bgcolor: "#ffebee", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 1.5 }}>
          <DeleteOutlineRoundedIcon sx={{ fontSize: "1.8rem", color: "#c62828" }} />
        </Box>
        <Typography sx={{ fontWeight: 700, fontSize: "1.1rem", color: "#1e293b" }}>Delete Server?</Typography>
      </DialogTitle>
      <DialogContent sx={{ textAlign: "center", pb: 1 }}>
        <Typography sx={{ fontSize: "0.85rem", color: "#64748b" }}>
          Are you sure you want to delete<br />
          <strong style={{ color: "#1e293b" }}>"{serverName}"</strong>?
        </Typography>
        <Typography sx={{ fontSize: "0.78rem", color: "#ef4444", mt: 1, fontWeight: 600 }}>This action cannot be undone.</Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3, gap: 1, justifyContent: "center" }}>
        <Button onClick={onClose} variant="outlined" sx={{ textTransform: "none", fontWeight: 600, borderRadius: "8px", borderColor: "#e2e8f0", color: "#64748b", px: 3 }}>Cancel</Button>
        <Button onClick={onConfirm} variant="contained" sx={{ textTransform: "none", fontWeight: 700, borderRadius: "8px", bgcolor: "#c62828", "&:hover": { bgcolor: "#b71c1c" }, px: 3 }}>
          Delete Server
        </Button>
      </DialogActions>
    </Dialog>
  );
}

function TestConnectionModal({ open, onClose, server }) {
  const [testing, setTesting] = useState(false);
  const [result, setResult] = useState(null);

  React.useEffect(() => { if (open) { setTesting(false); setResult(null); } }, [open]);

  const handleTest = () => {
    setTesting(true); setResult(null);
    setTimeout(() => { setTesting(false); setResult(server?.status === "Active" ? "success" : "fail"); }, 1800);
  };

  if (!server) return null;
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: "16px" } }}>
      <DialogTitle sx={{ background: "linear-gradient(135deg,#023861,#035a96)", color: "#fff", py: 2, px: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <WifiRoundedIcon sx={{ fontSize: "1.3rem" }} />
            <Box>
              <Typography sx={{ fontWeight: 700, fontSize: "0.98rem" }}>Test Connection</Typography>
              <Typography sx={{ fontSize: "0.7rem", opacity: 0.75 }}>{server.name}</Typography>
            </Box>
          </Box>
          <IconButton onClick={onClose} sx={{ color: "#fff", p: 0.5 }}><CancelRoundedIcon /></IconButton>
        </Box>
      </DialogTitle>
      <DialogContent sx={{ p: 3, pt: 3.5, bgcolor: "#f8fafc" }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          <Box sx={{ display: "flex", py: 0.8, borderBottom: "1px solid #f1f5f9" }}>
            <Typography sx={{ fontSize: "0.78rem", color: "#94a3b8", fontWeight: 600, minWidth: 120 }}>Host / IP</Typography>
            <Typography sx={{ fontSize: "0.82rem", color: "#1e293b", fontWeight: 500, fontFamily: "monospace" }}>{server.host}</Typography>
          </Box>
          <Box sx={{ display: "flex", py: 0.8, borderBottom: "1px solid #f1f5f9" }}>
            <Typography sx={{ fontSize: "0.78rem", color: "#94a3b8", fontWeight: 600, minWidth: 120 }}>Port</Typography>
            <Typography sx={{ fontSize: "0.82rem", color: "#1e293b", fontWeight: 500 }}>{server.port}</Typography>
          </Box>
          <Box sx={{ display: "flex", py: 0.8, borderBottom: "1px solid #f1f5f9" }}>
            <Typography sx={{ fontSize: "0.78rem", color: "#94a3b8", fontWeight: 600, minWidth: 120 }}>Protocol</Typography>
            <Typography sx={{ fontSize: "0.82rem", color: "#1e293b", fontWeight: 500 }}>{server.protocol}</Typography>
          </Box>
          <Box sx={{ display: "flex", py: 0.8 }}>
            <Typography sx={{ fontSize: "0.78rem", color: "#94a3b8", fontWeight: 600, minWidth: 120 }}>Current Status</Typography>
            <StatusBadge status={server.status} />
          </Box>
        </Box>

        {result === "success" && (
          <Box sx={{ mt: 2.5, p: 1.5, bgcolor: "#e8f5e9", borderRadius: "10px", border: "1px solid #a5d6a7", display: "flex", alignItems: "center", gap: 1 }}>
            <CheckCircleRoundedIcon sx={{ color: "#2e7d32", fontSize: "1.2rem" }} />
            <Typography sx={{ fontSize: "0.83rem", fontWeight: 700, color: "#2e7d32" }}>Connection Successful</Typography>
          </Box>
        )}
        {result === "fail" && (
          <Box sx={{ mt: 2.5, p: 1.5, bgcolor: "#ffebee", borderRadius: "10px", border: "1px solid #ef9a9a", display: "flex", alignItems: "center", gap: 1 }}>
            <CancelRoundedIcon sx={{ color: "#c62828", fontSize: "1.2rem" }} />
            <Typography sx={{ fontSize: "0.83rem", fontWeight: 700, color: "#c62828" }}>Connection Failed</Typography>
          </Box>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2, borderTop: "1px solid #f0f4f8", gap: 1 }}>
        <Button onClick={onClose} sx={{ textTransform: "none", color: "#64748b", fontWeight: 600 }}>Close</Button>
        <Button variant="contained" onClick={handleTest} disabled={testing} startIcon={<WifiRoundedIcon />} sx={primaryButton}>
          {testing ? "Testing..." : "Test Now"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default function ManageServer() {
  const [servers, setServers] = useState(INITIAL_SERVERS);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterOrg, setFilterOrg] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState("add");
  const [formInitial, setFormInitial] = useState(null);

  const [viewServer, setViewServer] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [actionMenu, setActionMenu] = useState(null);
  const [testTarget, setTestTarget] = useState(null);

  const filtered = servers.filter((s) => {
    const q = search.toLowerCase();
    const matchSearch = !q || s.name.toLowerCase().includes(q) || s.host.toLowerCase().includes(q) || (s.dbName || "").toLowerCase().includes(q);
    const matchStatus = !filterStatus || s.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const allOrgs = [...new Set(servers.map((s) => s.org))];

  const handleSave = (form) => {
    if (formMode === "edit") {
      setServers((prev) => prev.map((s) => s.id === form.id ? { ...form } : s));
    } else {
      setServers((prev) => [...prev, { ...form, id: Date.now(), lastCheck: "Just now" }]);
    }
    setFormOpen(false);
  };

  // const handleSetDefault = (id) => {
  //   setServers((prev) => prev.map((s) => ({ ...s, isDefault: s.id === id })));
  // };

  const handleDisable = (id) => {
    setServers((prev) => prev.map((s) => s.id === id ? { ...s, status: s.status === "Inactive" ? "Active" : "Inactive" } : s));
  };

  const handleDelete = () => {
    setServers((prev) => prev.filter((s) => s.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const summaryCards = [
    { label: "Total Servers", value: servers.length, color: "#023861", bg: "#e8f0f7" },
    { label: "Active Servers", value: servers.filter((s) => s.status === "Active").length, color: "#2e7d32", bg: "#e8f5e9" },
    { label: "Offline Servers", value: servers.filter((s) => s.status === "Offline").length, color: "#c62828", bg: "#ffebee" },
    { label: "On-Premise Servers", value: servers.filter((s) => s.type === "On-Premise Server").length, color: "#7c3aed", bg: "#f3e8ff" },
  ];

  const TABLE_COLS = [
    { key: "Database Name", width: "16%" },
    { key: "Database Type", width: "13%" },
    { key: "Base URL",      width: "18%" },
    { key: "IP Address",    width: "16%" },
    { key: "PORT No",       width: "8%",  align: "center" },
    { key: "Status",        width: "10%", align: "center" },
    { key: "Last Check",    width: "11%" },
    { key: "Actions",       width: "8%",  align: "center" },
  ];

  return (
    <>
      {/* Page Title */}
      <Box sx={{ mb: 3 }}>
        <Typography sx={{ fontSize: { xs: "1.3rem", sm: "1.6rem" }, fontWeight: 700, color: "#023861" }}>Manage Server</Typography>
        <Typography sx={{ fontSize: "0.82rem", color: "#718096", mt: 0.5 }}>Configure and manage RTMS server connections.</Typography>
      </Box>

      {/* Summary Cards */}
      {/* <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(4,1fr)" }, gap: 2, mb: 3 }}>
        {summaryCards.map((c) => (
          <Card key={c.label} sx={{ borderRadius: "12px", border: "1px solid rgba(2,56,97,0.08)", boxShadow: "0 5px 20px rgba(2,56,97,0.07)" }}>
            <CardContent sx={{ p: "16px !important" }}>
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 600, color: c.color, textTransform: "uppercase", letterSpacing: 0.6 }}>{c.label}</Typography>
              <Typography sx={{ fontSize: "2rem", fontWeight: 800, color: c.color, lineHeight: 1.2 }}>{c.value}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box> */}

      {/* Server Management Card */}
      <Card sx={{ borderRadius: "14px", border: "1px solid rgba(2,56,97,0.08)", boxShadow: "0 4px 24px rgba(2,56,97,0.08)", overflow: "hidden" }}>
        {/* Toolbar */}
        <Box sx={{ px: 2.5, pt: 2.5, pb: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <TextField
              size="small" placeholder="Search Server..."
              value={search} onChange={(e) => setSearch(e.target.value)}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchRoundedIcon sx={{ fontSize: "1.1rem", color: "#94a3b8" }} /></InputAdornment> }}
              sx={{ width: 180, "& .MuiOutlinedInput-root": { borderRadius: "9px" } }}
            />
            <FormControl size="small" sx={{ width: 180 }}>
              <InputLabel>Server Type</InputLabel>
              <Select label="Server Type" value={filterType} onChange={(e) => setFilterType(e.target.value)} sx={{ borderRadius: "8px" }}>
                <MenuItem value="">All</MenuItem>
                {["Central Server","On-Premise Server","Cloud Server","Dedicated Server"].map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ width: 180 }}>
              <InputLabel>Organization</InputLabel>
              <Select label="Organization" value={filterOrg} onChange={(e) => setFilterOrg(e.target.value)} sx={{ borderRadius: "8px" }}>
                <MenuItem value="">All</MenuItem>
                {allOrgs.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>)}
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ width: 180 }}>
              <InputLabel>Status</InputLabel>
              <Select label="Status" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} sx={{ borderRadius: "8px" }}>
                <MenuItem value="">All</MenuItem>
                {["Active","Offline","Inactive","Error"].map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
              </Select>
            </FormControl>
            <Box sx={{ flex: 1 }} />
            <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={() => { setFormMode("add"); setFormInitial(null); setFormOpen(true); }} sx={{ ...primaryButton, height: 40, whiteSpace: "nowrap" }}>
              Add Server
            </Button>
          </Box>
        </Box>

        {/* Table */}
        <Box sx={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
            <colgroup>
              {TABLE_COLS.map((col) => <col key={col.key} style={{ width: col.width }} />)}
            </colgroup>
            <thead>
              <tr style={{ background: "linear-gradient(90deg,#023861,#035a96)" }}>
                {TABLE_COLS.map((col) => (
                  <th key={col.key} style={{ padding: "12px 16px", textAlign: col.align || "center", fontSize: "0.72rem", fontWeight: 700, color: "rgba(255,255,255,0.9)", textTransform: "uppercase", letterSpacing: 0.7, whiteSpace: "nowrap" }}>
                    {col.key}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={TABLE_COLS.length} style={{ textAlign: "center", padding: "40px", fontSize: "0.85rem", color: "#94a3b8" }}>No servers found</td></tr>
              ) : (
                filtered.map((row, i) => (
                  <tr key={row.id}
                    style={{ borderBottom: "1px solid #f0f4f8", background: i % 2 === 0 ? "#fff" : "#fafcff" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f7ff")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = i % 2 === 0 ? "#fff" : "#fafcff")}
                  >
                    <td style={{ padding: "12px 16px", fontSize: "0.82rem", color: "#475569", verticalAlign: "middle", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",textAlign: "center" }}>{row.dbName || "—"}</td>
                    <td style={{ padding: "12px 16px", fontSize: "0.82rem", color: "#475569", verticalAlign: "middle", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",textAlign: "center" }}>{row.dbType || "—"}</td>
                    <td style={{ padding: "12px 16px", fontSize: "0.78rem", color: "#475569", fontFamily: "monospace", verticalAlign: "middle", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",textAlign: "center" }}>{row.baseUrl || "—"}</td>
                    <td style={{ padding: "12px 16px", fontSize: "0.82rem", color: "#475569", fontFamily: "monospace", verticalAlign: "middle", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",textAlign: "center" }}>{row.host || "—"}</td>
                    <td style={{ padding: "12px 16px", fontSize: "0.82rem", color: "#475569", textAlign: "center", verticalAlign: "middle" }}>{row.port || "—"}</td>
                    <td style={{ padding: "12px 16px", textAlign: "center", verticalAlign: "middle" }}><StatusBadge status={row.status} /></td>
                    <td style={{ padding: "12px 16px",textAlign: "center", fontSize: "0.78rem", color: "#64748b", verticalAlign: "middle", whiteSpace: "nowrap" }}>{row.lastCheck}</td>
                    <td style={{ padding: "12px 16px", textAlign: "center", verticalAlign: "middle" }}>
                      <Box sx={{ display: "flex", gap: 0.5, justifyContent: "center", alignItems: "center" }}>
                        <Tooltip title="Edit">
                          <IconButton size="small" onClick={() => { setFormMode("edit"); setFormInitial(row); setFormOpen(true); }} sx={{ p: "5px", color: "#1976d2", "&:hover": { bgcolor: "#e3f2fd" }, borderRadius: "7px" }}>
                            <EditRoundedIcon sx={{ fontSize: "1rem" }} />
                          </IconButton>
                        </Tooltip>
                        {/* <Tooltip title="Delete">
                          <IconButton size="small" onClick={() => setDeleteTarget(row)} sx={{ p: "5px", color: "#d32f2f", "&:hover": { bgcolor: "#ffebee" }, borderRadius: "7px" }}>
                            <DeleteOutlineRoundedIcon sx={{ fontSize: "1rem" }} />
                          </IconButton>
                        </Tooltip> */}
                        <Tooltip title="Lock">
                          <IconButton size="small" onClick={() => handleDisable(row.id)} sx={{ p: "5px", color: "#7c3aed", "&:hover": { bgcolor: "#ede9fe" }, borderRadius: "7px" }}>
                            <LockOutlinedIcon sx={{ fontSize: "1rem" }} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </Box>

        {/* Footer */}
        <Box sx={{ px: 2.5, py: 1.5, borderTop: "1px solid #f0f4f8", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography sx={{ fontSize: "0.75rem", color: "#94a3b8" }}>Showing {filtered.length} of {servers.length} servers</Typography>
          <Typography sx={{ fontSize: "0.72rem", color: "#cbd5e1" }}>RTMS Server Management</Typography>
        </Box>
      </Card>

      {/* Modals */}
      <ServerFormModal open={formOpen} onClose={() => setFormOpen(false)} onSave={handleSave} initial={formInitial} mode={formMode} />
      <ViewModal open={!!viewServer} onClose={() => setViewServer(null)} server={viewServer} />
      <DeleteModal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} serverName={deleteTarget?.name} />
      <TestConnectionModal open={!!testTarget} onClose={() => setTestTarget(null)} server={testTarget} />
    </>
  );
}
