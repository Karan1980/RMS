import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Box, Typography, Divider, List, ListItemButton,
  ListItemIcon, ListItemText, TextField, Button, InputAdornment, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions, Chip, Avatar,
  Switch, FormControlLabel, MenuItem, Select, FormControl, InputLabel, FormHelperText,
} from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import VerifiedIcon from "@mui/icons-material/Verified";
import LockIcon from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import SecurityIcon from "@mui/icons-material/Security";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const SIDEBAR_WIDTH = 240;

const navItems = [
  { label: "User Profile", icon: <AccountCircleIcon /> },
  { label: "Two Step Verification", icon: <VerifiedUserIcon /> },
  { label: "Change Password", icon: <LockIcon /> },
  { label: "Recovery Options", icon: <SecurityIcon /> },
];

function ProfileSection() {
  const { username } = useSelector((state) => state.auth);
  const {
    email, contactNumber, employeeID,
    organizationName, department, position, roleInRTMS, passportPhoto,
  } = useSelector((state) => state.registerAuth);

  const initialValues = {
    username: username || "karan.sharma",
    email: email || "karan.sharma@rtms.gov.in",
    contactNumber: contactNumber || "+91 98765 43210",
    employeeID: employeeID || "EMP-2024-0047",
    organizationName: organizationName || "Ministry of Defence",
    department: department || "Cyber Security Division",
    position: position || "Senior Analyst",
    roleInRTMS: roleInRTMS || "Admin",
  };

  const [editValues, setEditValues] = useState(initialValues);
  const [isEditing, setIsEditing] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [previewPhoto, setPreviewPhoto] = useState(null);

  const photoSrc = previewPhoto || (passportPhoto instanceof File
    ? URL.createObjectURL(passportPhoto)
    : passportPhoto || null);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) setPreviewPhoto(URL.createObjectURL(file));
  };

  const handleConfirm = () => { setConfirmOpen(false); setIsEditing(true); };
  const handleCancel = () => { setIsEditing(false); setEditValues(initialValues); setPreviewPhoto(null); };

  const allRows = [
    { label: "Username",         key: "username",      editable: false },
    { label: "Employee ID",      key: "employeeID",    editable: false },
    { label: "Email Address",    key: "email",         editable: true },
    { label: "Contact Number",   key: "contactNumber", editable: true },
    { label: "Organization / Unit", key: "organizationName", editable: true },
    { label: "Department",       key: "department",    editable: true },
    { label: "Position",         key: "position",      editable: true },
    { label: "Role in RTMS",     key: "roleInRTMS",    editable: true },
  ];

  return (
    <Box>
      <Box sx={{ display: "flex", flexDirection: "row-reverse", gap: 4, alignItems: "flex-start" }}>

        <Box sx={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Box sx={{
            width: 230, height: 276,
            borderRadius: "14px", overflow: "hidden",
            border: "2.5px solid rgba(2,56,97,0.13)",
            boxShadow: "0 8px 28px rgba(2,56,97,0.13)",
            bgcolor: "#eef2f7", position: "relative",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {photoSrc ? (
              <Box component="img" src={photoSrc} alt="Photo"
                sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : (
              <Box display="flex" flexDirection="column" alignItems="center" gap={1}>
                <Avatar sx={{ width: 74, height: 74, bgcolor: "rgba(2,56,97,0.12)" }}>
                  <AccountCircleIcon sx={{ fontSize: "2.4rem", color: "#94a3b8" }} />
                </Avatar>
                <Typography fontSize="0.78rem" color="#94a3b8">No Photo</Typography>
              </Box>
            )}
            {isEditing && (
              <Box component="label" sx={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                bgcolor: "rgba(2,56,97,0.75)", py: 0.8,
                display: "flex", alignItems: "center", justifyContent: "center",
                gap: 0.5, cursor: "pointer",
                "&:hover": { bgcolor: "rgba(2,56,97,0.88)" },
              }}>
                <CameraAltIcon sx={{ fontSize: "0.9rem", color: "#fff" }} />
                <Typography fontSize="0.78rem" color="#fff" fontWeight={600}>Change</Typography>
                <input type="file" accept="image/*" hidden onChange={handlePhotoChange} />
              </Box>
            )}
          </Box>
        </Box>

        <Box sx={{ flex: 1 }}>
          <Box display="flex" alignItems="center" justifyContent="space-between" mb={0.5}>
            <Box display="flex" alignItems="center" gap={1}>
              <Typography fontWeight={800} fontSize="1.55rem" color="#1e293b" lineHeight={1.2}>
                {editValues.username}
              </Typography>
              <VerifiedIcon sx={{ fontSize: "1.1rem", color: "#023861" }} />
            </Box>

          </Box>

          <Chip
            label={editValues.roleInRTMS}
            size="small"
            sx={{
              mb: 2.5, textTransform: "capitalize", fontWeight: 700, fontSize: "0.82rem",
              bgcolor: "rgba(2,56,97,0.08)", color: "#023861",
              border: "1px solid rgba(2,56,97,0.15)", borderRadius: "8px",
            }}
          />

          <Box sx={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {allRows.map(({ label, key }, idx) => (
              <Box key={key} sx={{
                display: "flex", alignItems: "center",
                py: 1.1,
                borderBottom: idx < allRows.length - 1 ? "1px solid rgba(2,56,97,0.07)" : "none",
              }}>
                <Typography sx={{ width: 180, flexShrink: 0, fontSize: "0.86rem", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.6 }}>
                  {label}
                </Typography>
                <Typography sx={{ flex: 1, fontSize: "0.97rem", color: "#1e293b", fontWeight: 600 }}>
                  {editValues[key] || ""}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      <Box sx={{ mt: 4, bgcolor: "#f8fafc", borderRadius: "14px", border: "1px solid rgba(2,56,97,0.08)", p: 3 }}>

        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
          {[
            { label: "Username",           key: "username",         editable: false },
            { label: "Employee ID",         key: "employeeID",       editable: false },
            { label: "Email Address",       key: "email",            editable: true  },
            { label: "Contact Number",      key: "contactNumber",    editable: true  },
            { label: "Organization / Unit", key: "organizationName", editable: true  },
            { label: "Department",          key: "department",       editable: true  },
            { label: "Position",            key: "position",         editable: true  },
            { label: "Role in RTMS",        key: "roleInRTMS",       editable: true  },
          ].map(({ label, key, editable }) => {
            const canEdit = isEditing && editable;
            return (
              <TextField
                key={key}
                label={label}
                value={editValues[key] || ""}
                variant="outlined"
                size="small"
                fullWidth
                onChange={(e) => canEdit && setEditValues((prev) => ({ ...prev, [key]: e.target.value }))}
                InputProps={{ readOnly: !canEdit }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    bgcolor: "#fff",
                    fontSize: "0.88rem",
                    "& fieldset": { borderColor: canEdit ? "rgba(2,56,97,0.2)" : "rgba(2,56,97,0.1)" },
                    ...(canEdit && {
                      "&:hover fieldset": { borderColor: "#035a96" },
                      "&.Mui-focused fieldset": { borderColor: "#023861", borderWidth: "2px" },
                    }),
                  },
                  "& .MuiOutlinedInput-input": { color: "#1e293b", fontWeight: 500, fontSize: "0.95rem" },
                  "& .MuiInputLabel-root": { fontSize: "0.86rem", color: canEdit ? "#64748b" : "#94a3b8" },
                  "& .MuiInputLabel-root.Mui-focused": { color: "#023861" },
                }}
              />
            );
          })}
        </Box>

        <Box display="flex" justifyContent="flex-end" gap={1} mt={3}>
          <Button
            startIcon={<EditIcon sx={{ fontSize: "0.95rem !important" }} />}
            onClick={() => setConfirmOpen(true)}
            variant="contained" size="medium"
            sx={{ width: 140, borderRadius: "8px", textTransform: "none", fontWeight: 600, fontSize: "0.95rem", py: 0.9, background: "linear-gradient(90deg, #023861, #035a96)", boxShadow: "0 3px 10px rgba(2,56,97,0.25)", "&:hover": { background: "linear-gradient(90deg, #011f3d, #023861)" } }}>
            Edit Profile
          </Button>
          <Button startIcon={<SaveIcon sx={{ fontSize: "0.95rem !important" }} />}
            variant="contained" size="medium"
            sx={{ width: 140, borderRadius: "8px", textTransform: "none", fontWeight: 600, fontSize: "0.95rem", py: 0.9, background: "linear-gradient(90deg, #023861, #035a96)", "&:hover": { background: "linear-gradient(90deg, #011f3d, #023861)" } }}>
            Save
          </Button>
          <Button startIcon={<CloseIcon sx={{ fontSize: "0.95rem !important" }} />}
            variant="contained" size="medium" onClick={handleCancel}
            sx={{ width: 140, borderRadius: "8px", textTransform: "none", fontWeight: 600, fontSize: "0.95rem", py: 0.9, background: "linear-gradient(90deg, #023861, #035a96)", "&:hover": { background: "linear-gradient(90deg, #011f3d, #023861)" } }}>
            Cancel
          </Button>
        </Box>

      </Box>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}
        PaperProps={{ sx: { borderRadius: "18px", boxShadow: "0 16px 48px rgba(2,56,97,0.18)", minWidth: 380, overflow: "hidden" } }}>

        <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 2, pt: 2.5, pb: 1 }}>
          <Box sx={{
            width: 44, height: 44, borderRadius: "12px",
            bgcolor: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)",
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            <WarningAmberIcon sx={{ color: "#f59e0b", fontSize: "1.4rem" }} />
          </Box>
          <Box>
            <Typography fontWeight={700} fontSize="1.1rem" color="#1e293b">Edit Profile?</Typography>
            <Typography fontSize="0.85rem" color="#94a3b8" mt={0.2}>This will unlock editable fields</Typography>
          </Box>
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ py: 2.5 }}>
          <Typography fontSize="0.95rem" color="#64748b" lineHeight={1.75}>
            You're about to edit your profile information. Please review your changes carefully and save before leaving the page.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button onClick={() => setConfirmOpen(false)} variant="outlined" size="small"
            sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, borderColor: "#e2e8f0", color: "#64748b", px: 2, "&:hover": { borderColor: "#94a3b8", bgcolor: "#f8fafc" } }}>
            Cancel
          </Button>
          <Button onClick={handleConfirm} variant="contained" size="small"
            sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, px: 2.5, background: "linear-gradient(90deg, #023861, #035a96)", boxShadow: "0 3px 10px rgba(2,56,97,0.25)", "&:hover": { background: "linear-gradient(90deg, #011f3d, #023861)" } }}>
            Yes, Edit
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

function ChangePasswordSection() {
  const [values, setValues] = useState({ current: "", newPass: "", confirm: "" });
  const [show, setShow] = useState({ current: false, newPass: false, confirm: false });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpError, setOtpError] = useState("");
  const [otpTimer, setOtpTimer] = useState(60);
  const otpRefs = React.useRef([]);

  React.useEffect(() => {
    if (!otpStep) return;
    setOtpTimer(60);
    const interval = setInterval(() => setOtpTimer((t) => { if (t <= 1) { clearInterval(interval); return 0; } return t - 1; }), 1000);
    return () => clearInterval(interval);
  }, [otpStep]);

  const toggle = (field) => setShow((p) => ({ ...p, [field]: !p[field] }));

  const validate = () => {
    const e = {};
    if (!values.current) e.current = "Current password is required";
    if (!values.newPass || values.newPass.length < 8) e.newPass = "Minimum 8 characters required";
    if (values.newPass !== values.confirm) e.confirm = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleOtpChange = (idx, val) => {
    if (!/^[0-9]?$/.test(val)) return;
    const updated = [...otp];
    updated[idx] = val;
    setOtp(updated);
    setOtpError("");
    if (val && idx < 5) otpRefs.current[idx + 1]?.focus();
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === "Backspace" && !otp[idx] && idx > 0) otpRefs.current[idx - 1]?.focus();
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setOtpStep(true);
    setOtp(["", "", "", "", "", ""]);
    setOtpError("");
    setTimeout(() => otpRefs.current[0]?.focus(), 100);
  };

  const handleVerifyOtp = () => {
    const enteredOtp = otp.join("");
    if (enteredOtp.length < 6) { setOtpError("Please enter the complete 6-digit OTP"); return; }
    if (enteredOtp === "123456") {
      setOtpStep(false);
      setSuccess(true);
      setValues({ current: "", newPass: "", confirm: "" });
      setOtp(["", "", "", "", "", ""]);
      setTimeout(() => setSuccess(false), 3000);
    } else {
      setOtpError("Invalid OTP. Please try again.");
    }
  };

  const fieldSx = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "10px", bgcolor: "#fff", fontSize: "0.95rem",
      "& fieldset": { borderColor: "rgba(2,56,97,0.15)" },
      "&:hover fieldset": { borderColor: "#035a96" },
      "&.Mui-focused fieldset": { borderColor: "#023861", borderWidth: "2px" },
    },
    "& .MuiOutlinedInput-input": { color: "#1e293b", fontWeight: 500 },
    "& .MuiInputLabel-root": { fontSize: "0.86rem", color: "#64748b" },
    "& .MuiInputLabel-root.Mui-focused": { color: "#023861" },
    "& .MuiFormHelperText-root": { fontSize: "0.78rem" },
  };

  const fields = [
    { key: "current", label: "Current Password" },
    { key: "newPass", label: "New Password" },
    { key: "confirm", label: "Confirm New Password" },
  ];

  return (
    <Box>
      <Box display="flex" alignItems="center" gap={1.5} mb={3}>
        <Box sx={{ width: 42, height: 42, borderRadius: "12px", bgcolor: "rgba(2,56,97,0.07)", border: "1px solid rgba(2,56,97,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <LockIcon sx={{ fontSize: "1.2rem", color: "#023861" }} />
        </Box>
        <Box>
          <Typography fontWeight={800} fontSize="1.30rem" color="#1e293b">Change Password</Typography>
          <Typography fontSize="0.78rem" color="#94a3b8">Update your account password securely</Typography>
        </Box>
      </Box>

      <Divider sx={{ mb: 3, borderColor: "rgba(2,56,97,0.07)" }} />

      {success && (
        <Box display="flex" alignItems="center" gap={1} mb={2.5} sx={{ bgcolor: "rgba(22,163,74,0.07)", border: "1px solid rgba(22,163,74,0.2)", borderRadius: "10px", px: 2, py: 1.2 }}>
          <CheckCircleOutlineIcon sx={{ color: "#16a34a", fontSize: "1.1rem" }} />
          <Typography fontSize="0.88rem" color="#16a34a" fontWeight={600}>Password updated successfully!</Typography>
        </Box>
      )}

      <Box sx={{ bgcolor: "#f8fafc", borderRadius: "14px", border: "1px solid rgba(2,56,97,0.08)", p: 3 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, maxWidth: 480 }}>
          {fields.map(({ key, label }) => (
            <TextField
              key={key}
              label={label}
              type={show[key] ? "text" : "password"}
              value={values[key]}
              size="small"
              fullWidth
              error={!!errors[key]}
              helperText={errors[key] || ""}
              onChange={(e) => { setValues((p) => ({ ...p, [key]: e.target.value })); setErrors((p) => ({ ...p, [key]: "" })); }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => toggle(key)} edge="end" size="small" sx={{ color: "#94a3b8" }}>
                      {show[key] ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={fieldSx}
            />
          ))}
        </Box>

        <Box mt={2.5} mb={3}>
          <Typography fontSize="0.75rem" color="#94a3b8" fontWeight={600} mb={0.8}>Password must contain:</Typography>
          {[
            { rule: "At least 8 characters", met: values.newPass.length >= 8 },
            { rule: "One uppercase letter", met: /[A-Z]/.test(values.newPass) },
            { rule: "One number", met: /[0-9]/.test(values.newPass) },
            { rule: "One special character", met: /[^A-Za-z0-9]/.test(values.newPass) },
          ].map(({ rule, met }) => (
            <Box key={rule} display="flex" alignItems="center" gap={0.8} mb={0.4}>
              <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: met ? "#16a34a" : "#cbd5e1" }} />
              <Typography fontSize="0.75rem" color={met ? "#16a34a" : "#94a3b8"} fontWeight={met ? 600 : 400}>{rule}</Typography>
            </Box>
          ))}
        </Box>

        {otpStep && (
          <Box sx={{ mt: 3, p: 2.5, bgcolor: "rgba(2,56,97,0.03)", borderRadius: "12px", border: "1px solid rgba(2,56,97,0.1)" }}>
            <Box display="flex" alignItems="center" gap={1} mb={0.5}>
              <LockIcon sx={{ fontSize: "1rem", color: "#023861" }} />
              <Typography fontWeight={700} fontSize="0.95rem" color="#1e293b">OTP Verification</Typography>
            </Box>
            <Typography fontSize="0.78rem" color="#94a3b8" mb={2}>
              OTP has been sent to your registered email address.
            </Typography>
            <Box display="flex" gap={1} justifyContent="center" mb={1.5}>
              {otp.map((digit, idx) => (
                <Box
                  key={idx}
                  component="input"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  ref={(el) => (otpRefs.current[idx] = el)}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                  sx={{
                    width: 46, height: 52, textAlign: "center",
                    fontSize: "1.3rem", fontWeight: 700, color: "#1e293b",
                    border: `2px solid ${otpError ? "#ef4444" : digit ? "#023861" : "rgba(2,56,97,0.2)"}`,
                    borderRadius: "10px", bgcolor: "#fff", outline: "none",
                    transition: "border-color 0.2s",
                    "&:focus": { borderColor: "#023861", boxShadow: "0 0 0 3px rgba(2,56,97,0.1)" },
                  }}


                  
                />
              ))}
            </Box>
            {otpError && (
              <Typography fontSize="0.78rem" color="#ef4444" textAlign="center" mb={1}>{otpError}</Typography>
            )}
            <Box display="flex" alignItems="center" justifyContent="space-between" mt={1}>
              <Typography fontSize="0.78rem" color={otpTimer > 0 ? "#94a3b8" : "#023861"} fontWeight={600}>
                {otpTimer > 0 ? `Resend OTP in ${otpTimer}s` : (
                  <Box component="span" sx={{ cursor: "pointer", textDecoration: "underline" }}
                    onClick={() => { setOtpTimer(60); setOtp(["", "", "", "", "", ""]); setOtpError(""); }}>
                    Resend OTP
                  </Box>
                )}
              </Typography>
              <Box display="flex" gap={1}>
                <Button size="small" variant="outlined" onClick={() => { setOtpStep(false); setOtpError(""); }}
                  sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, borderColor: "#e2e8f0", color: "#64748b", "&:hover": { borderColor: "#94a3b8" } }}>
                  Cancel
                </Button>
                <Button size="small" variant="contained" onClick={handleVerifyOtp}
                  sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, background: "linear-gradient(90deg, #023861, #035a96)", boxShadow: "0 3px 10px rgba(2,56,97,0.2)", "&:hover": { background: "linear-gradient(90deg, #011f3d, #023861)" } }}>
                  Verify & Update
                </Button>
              </Box>
            </Box>
          </Box>
        )}

        {!otpStep && (
          <Box display="flex" justifyContent="flex-end" mt={2.5}>
            <Button
              variant="contained" size="medium" onClick={handleSubmit}
              sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, fontSize: "0.95rem", px: 3, py: 0.9, background: "linear-gradient(90deg, #023861, #035a96)", boxShadow: "0 3px 10px rgba(2,56,97,0.25)", "&:hover": { background: "linear-gradient(90deg, #011f3d, #023861)" } }}>
              Update Password
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
}

const SECRET_QUESTIONS = [
  "What is your date of birth as per your government ID?",
  "What is your birth place (district)?",
  "What is your mother's name?",
  "What is your father's name?",
  "Who are/were your siblings, including deceased siblings?",
  "What is your Aadhaar card number?",
];

const cardSx = {
  bgcolor: "#f8fafc", borderRadius: "14px",
  border: "1px solid rgba(2,56,97,0.08)", p: 3, mb: 3,
};

const fieldSxRecovery = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px", bgcolor: "#fff", fontSize: "0.95rem",
    "& fieldset": { borderColor: "rgba(2,56,97,0.15)" },
    "&:hover fieldset": { borderColor: "#035a96" },
    "&.Mui-focused fieldset": { borderColor: "#023861", borderWidth: "2px" },
  },
  "& .MuiOutlinedInput-input": { color: "#1e293b", fontWeight: 500 },
  "& .MuiInputLabel-root": { fontSize: "0.86rem", color: "#64748b" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#023861" },
  "& .MuiFormHelperText-root": { fontSize: "0.78rem" },
};

function SectionHeader({ icon, title, subtitle }) {
  return (
    <Box display="flex" alignItems="center" gap={1.5} mb={2}>
      <Box sx={{ width: 40, height: 40, borderRadius: "10px", bgcolor: "rgba(2,56,97,0.07)", border: "1px solid rgba(2,56,97,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        {icon}
      </Box>
      <Box>
        <Typography fontWeight={700} fontSize="0.95rem" color="#1e293b">{title}</Typography>
        <Typography fontSize="0.75rem" color="#94a3b8">{subtitle}</Typography>
      </Box>
    </Box>
  );
}

function RecoverySection() {
  // ── Recovery Phone ──
  const [phone, setPhone] = useState("");
  const [phoneEdit, setPhoneEdit] = useState(false);
  const [phoneErr, setPhoneErr] = useState("");

  // ── Recovery Email ──
  const [recEmail, setRecEmail] = useState("");
  const [emailEdit, setEmailEdit] = useState(false);
  const [emailErr, setEmailErr] = useState("");

  // ── Secret Questions ──
  const [questions, setQuestions] = useState(
    SECRET_QUESTIONS.map((q) => ({ question: q, answer: "", showAnswer: false }))
  );
  const [qEdit, setQEdit] = useState(false);
  const [qErrors, setQErrors] = useState(Array(5).fill(""));

  const validatePhone = (val) => /^[+]?[0-9\s\-]{7,15}$/.test(val.trim());
  const validateEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const handleSavePhone = () => {
    if (!phone.trim()) { setPhoneErr("Phone number is required"); return; }
    if (!validatePhone(phone)) { setPhoneErr("Enter a valid phone number"); return; }
    setPhoneErr(""); setPhoneEdit(false);
    toast.success("Recovery phone updated successfully!");
  };

  const handleSaveEmail = () => {
    if (!recEmail.trim()) { setEmailErr("Email is required"); return; }
    if (!validateEmail(recEmail)) { setEmailErr("Enter a valid email address"); return; }
    setEmailErr(""); setEmailEdit(false);
    toast.success("Recovery email updated successfully!");
  };

  const handleSaveQuestions = () => {
    const errs = questions.map((q) => (!q.answer.trim() ? "Answer is required" : ""));
    setQErrors(errs);
    if (errs.some(Boolean)) return;
    setQEdit(false);
    toast.success("Secret questions saved successfully!");
  };

  const updateQ = (idx, field, val) => {
    setQuestions((prev) => prev.map((q, i) => i === idx ? { ...q, [field]: val } : q));
    if (field === "answer") setQErrors((prev) => prev.map((e, i) => i === idx ? "" : e));
  };

  return (
    <Box>
      {/* Header */}
      <Box display="flex" alignItems="center" gap={1.5} mb={3}>
        <Box sx={{ width: 42, height: 42, borderRadius: "12px", bgcolor: "rgba(2,56,97,0.07)", border: "1px solid rgba(2,56,97,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <SecurityIcon sx={{ fontSize: "1.2rem", color: "#023861" }} />
        </Box>
        <Box>
          <Typography fontWeight={800} fontSize="1.35rem" color="#1e293b">Recovery Options</Typography>
          <Typography fontSize="0.78rem" color="#94a3b8">Manage your account security and recovery settings</Typography>
        </Box>
      </Box>

      <Divider sx={{ mb: 3, borderColor: "rgba(2,56,97,0.07)" }} />

      <Box sx={cardSx}>
        <SectionHeader
          icon={<PhoneIcon sx={{ fontSize: "1.1rem", color: "#023861" }} />}
          title="Recovery Phone"
          subtitle="Used to recover your account if you lose access"
        />
        {!phoneEdit ? (
          <Box display="flex" alignItems="center" justifyContent="space-between"
            sx={{ bgcolor: "#fff", borderRadius: "10px", border: "1px solid rgba(2,56,97,0.08)", px: 2.5, py: 1.5 }}>
            <Typography fontSize="0.88rem" color={phone ? "#1e293b" : "#94a3b8"} fontWeight={phone ? 600 : 400}>
              {phone || "No recovery phone added"}
            </Typography>
            <Button size="small" variant="outlined" startIcon={<EditIcon sx={{ fontSize: "0.85rem !important" }} />}
              onClick={() => setPhoneEdit(true)}
              sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, fontSize: "0.8rem", borderColor: "rgba(2,56,97,0.2)", color: "#023861", "&:hover": { borderColor: "#023861", bgcolor: "rgba(2,56,97,0.04)" } }}>
              {phone ? "Update" : "Add"}
            </Button>
          </Box>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, maxWidth: 400 }}>
            <TextField
              label="Recovery Phone Number"
              value={phone} size="small" fullWidth
              error={!!phoneErr} helperText={phoneErr}
              onChange={(e) => { setPhone(e.target.value); setPhoneErr(""); }}
              InputProps={{ startAdornment: <InputAdornment position="start"><PhoneIcon sx={{ fontSize: "1rem", color: "#94a3b8" }} /></InputAdornment> }}
              sx={fieldSxRecovery}
            />
            <Box display="flex" gap={1}>
              <Button size="small" variant="contained" onClick={handleSavePhone}
                sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, fontSize: "0.85rem", px: 2, background: "linear-gradient(90deg, #023861, #035a96)", "&:hover": { background: "linear-gradient(90deg, #011f3d, #023861)" } }}>
                Save
              </Button>
              <Button size="small" variant="outlined" onClick={() => { setPhoneEdit(false); setPhoneErr(""); }}
                sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, fontSize: "0.85rem", borderColor: "#e2e8f0", color: "#64748b", "&:hover": { borderColor: "#94a3b8" } }}>
                Cancel
              </Button>
              {phone && (
                <Button size="small" variant="outlined" onClick={() => { setPhone(""); setPhoneEdit(false); toast.info("Recovery phone removed."); }}
                  sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, fontSize: "0.85rem", borderColor: "#fca5a5", color: "#ef4444", "&:hover": { borderColor: "#ef4444", bgcolor: "rgba(239,68,68,0.04)" } }}>
                  Remove
                </Button>
              )}
            </Box>
          </Box>
        )}
      </Box>

      <Box sx={cardSx}>
        <SectionHeader
          icon={<EmailIcon sx={{ fontSize: "1.1rem", color: "#023861" }} />}
          title="Recovery Email"
          subtitle="Backup email to recover your account"
        />
        {!emailEdit ? (
          <Box display="flex" alignItems="center" justifyContent="space-between"
            sx={{ bgcolor: "#fff", borderRadius: "10px", border: "1px solid rgba(2,56,97,0.08)", px: 2.5, py: 1.5 }}>
            <Typography fontSize="0.88rem" color={recEmail ? "#1e293b" : "#94a3b8"} fontWeight={recEmail ? 600 : 400}>
              {recEmail || "No recovery email added"}
            </Typography>
            <Button size="small" variant="outlined" startIcon={<EditIcon sx={{ fontSize: "0.85rem !important" }} />}
              onClick={() => setEmailEdit(true)}
              sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, fontSize: "0.8rem", borderColor: "rgba(2,56,97,0.2)", color: "#023861", "&:hover": { borderColor: "#023861", bgcolor: "rgba(2,56,97,0.04)" } }}>
              {recEmail ? "Update" : "Add"}
            </Button>
          </Box>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, maxWidth: 400 }}>
            <TextField
              label="Recovery Email Address"
              value={recEmail} size="small" fullWidth
              error={!!emailErr} helperText={emailErr}
              onChange={(e) => { setRecEmail(e.target.value); setEmailErr(""); }}
              InputProps={{ startAdornment: <InputAdornment position="start"><EmailIcon sx={{ fontSize: "1rem", color: "#94a3b8" }} /></InputAdornment> }}
              sx={fieldSxRecovery}
            />
            <Box display="flex" gap={1}>
              <Button size="small" variant="contained" onClick={handleSaveEmail}
                sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, fontSize: "0.85rem", px: 2, background: "linear-gradient(90deg, #023861, #035a96)", "&:hover": { background: "linear-gradient(90deg, #011f3d, #023861)" } }}>
                Save
              </Button>
              <Button size="small" variant="outlined" onClick={() => { setEmailEdit(false); setEmailErr(""); }}
                sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, fontSize: "0.85rem", borderColor: "#e2e8f0", color: "#64748b", "&:hover": { borderColor: "#94a3b8" } }}>
                Cancel
              </Button>
              {recEmail && (
                <Button size="small" variant="outlined" onClick={() => { setRecEmail(""); setEmailEdit(false); toast.info("Recovery email removed."); }}
                  sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, fontSize: "0.85rem", borderColor: "#fca5a5", color: "#ef4444", "&:hover": { borderColor: "#ef4444", bgcolor: "rgba(239,68,68,0.04)" } }}>
                  Remove
                </Button>
              )}
            </Box>
          </Box>
        )}
      </Box>

      {/* 4. Secret Questions */}
      <Box sx={{ ...cardSx, mb: 0 }}>
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
          <SectionHeader
            icon={<HelpOutlineIcon sx={{ fontSize: "1.1rem", color: "#023861" }} />}
            title="Recovery Questions"
            subtitle="Answer these to verify your identity during recovery"
          />
          {!qEdit && (
            <Button size="small" variant="outlined" startIcon={<EditIcon sx={{ fontSize: "0.85rem !important" }} />}
              onClick={() => setQEdit(true)}
              sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, fontSize: "0.8rem", borderColor: "rgba(2,56,97,0.2)", color: "#023861", alignSelf: "flex-start", "&:hover": { borderColor: "#023861", bgcolor: "rgba(2,56,97,0.04)" } }}>
              {questions.some((q) => q.answer) ? "Update" : "Set Up"}
            </Button>
          )}
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {questions.map((q, idx) => (
            <Box key={idx} sx={{ bgcolor: "#fff", borderRadius: "10px", border: "1px solid rgba(2,56,97,0.08)", p: 2 }}>
              <Typography fontSize="0.78rem" color="#94a3b8" fontWeight={700} textTransform="uppercase" letterSpacing={0.6} mb={0.8}>
                Question {idx + 1}
              </Typography>
              <Typography fontSize="0.88rem" color="#1e293b" fontWeight={600} mb={qEdit ? 1.5 : 0}>
                {q.question}
              </Typography>
              {qEdit ? (
                <TextField
                  label="Your Answer"
                  type={q.showAnswer ? "text" : "password"}
                  value={q.answer} size="small" fullWidth
                  error={!!qErrors[idx]} helperText={qErrors[idx]}
                  onChange={(e) => updateQ(idx, "answer", e.target.value)}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton size="small" onClick={() => updateQ(idx, "showAnswer", !q.showAnswer)} sx={{ color: "#94a3b8" }}>
                          {q.showAnswer ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSxRecovery}
                />
              ) : (
                <Typography fontSize="0.82rem" color={q.answer ? "#16a34a" : "#94a3b8"} fontWeight={500} mt={0.5}>
                  {q.answer ? "Answer set ✓" : "Not answered yet"}
                </Typography>
              )}
            </Box>
          ))}
        </Box>

        {qEdit && (
          <Box display="flex" gap={1} mt={2.5} justifyContent="flex-end">
            <Button size="medium" variant="contained" onClick={handleSaveQuestions}
              sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, fontSize: "0.88rem", px: 2.5, background: "linear-gradient(90deg, #023861, #035a96)", boxShadow: "0 3px 10px rgba(2,56,97,0.2)", "&:hover": { background: "linear-gradient(90deg, #011f3d, #023861)" } }}>
              Save Questions
            </Button>
            <Button size="medium" variant="outlined" onClick={() => { setQEdit(false); setQErrors(Array(5).fill(""));  }}
              sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, fontSize: "0.88rem", borderColor: "#e2e8f0", color: "#64748b", "&:hover": { borderColor: "#94a3b8" } }}>
              Cancel
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
}



function TwoStepSection() {
  const [enabled, setEnabled] = useState(false);

  // Email verification state
  const [emailVal, setEmailVal] = useState("");
  const [emailErr, setEmailErr] = useState("");
  const [emailOtp, setEmailOtp] = useState(["", "", "", "", "", ""]);
  const [emailOtpStep, setEmailOtpStep] = useState(false);
  const [emailOtpErr, setEmailOtpErr] = useState("");
  const [emailTimer, setEmailTimer] = useState(60);
  const [emailVerified, setEmailVerified] = useState(false);
  const emailRefs = React.useRef([]);

  // Mobile verification state
  const [mobileVal, setMobileVal] = useState("");
  const [mobileErr, setMobileErr] = useState("");
  const [mobileOtp, setMobileOtp] = useState(["", "", "", "", "", ""]);
  const [mobileOtpStep, setMobileOtpStep] = useState(false);
  const [mobileOtpErr, setMobileOtpErr] = useState("");
  const [mobileTimer, setMobileTimer] = useState(60);
  const [mobileVerified, setMobileVerified] = useState(false);
  const mobileRefs = React.useRef([]);

  const validateEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
  const validateMobile = (v) => /^[+]?[0-9\s\-]{7,15}$/.test(v.trim());

  // Auto-enable when either is verified
  React.useEffect(() => {
    if (emailVerified || mobileVerified) setEnabled(true);
  }, [emailVerified, mobileVerified]);

  // Email OTP timer
  React.useEffect(() => {
    if (!emailOtpStep) return;
    setEmailTimer(60);
    const t = setInterval(() => setEmailTimer((v) => { if (v <= 1) { clearInterval(t); return 0; } return v - 1; }), 1000);
    return () => clearInterval(t);
  }, [emailOtpStep]);

  // Mobile OTP timer
  React.useEffect(() => {
    if (!mobileOtpStep) return;
    setMobileTimer(60);
    const t = setInterval(() => setMobileTimer((v) => { if (v <= 1) { clearInterval(t); return 0; } return v - 1; }), 1000);
    return () => clearInterval(t);
  }, [mobileOtpStep]);

  const handleOtpChange = (otp, setOtp, setErr, refs, idx, val) => {
    if (!/^[0-9]?$/.test(val)) return;
    const updated = [...otp]; updated[idx] = val;
    setOtp(updated); setErr("");
    if (val && idx < 5) refs.current[idx + 1]?.focus();
  };

  const handleOtpKeyDown = (otp, refs, idx, e) => {
    if (e.key === "Backspace" && !otp[idx] && idx > 0) refs.current[idx - 1]?.focus();
  };

  const handleSendEmailOtp = () => {
    if (!validateEmail(emailVal)) { setEmailErr("Enter a valid email address"); return; }
    setEmailErr(""); setEmailOtpStep(true);
    setEmailOtp(["", "", "", "", "", ""]); setEmailOtpErr("");
    setTimeout(() => emailRefs.current[0]?.focus(), 100);
    toast.info("OTP sent to your email address.");
  };

  const handleVerifyEmailOtp = () => {
    const val = emailOtp.join("");
    if (val.length < 6) { setEmailOtpErr("Enter complete 6-digit OTP"); return; }
    if (val === "123456") {
      setEmailOtpStep(false); setEmailVerified(true);
      toast.success("Email verified! Two-step verification enabled.");
    } else { setEmailOtpErr("Invalid OTP. Please try again."); }
  };

  const handleSendMobileOtp = () => {
    if (!validateMobile(mobileVal)) { setMobileErr("Enter a valid mobile number"); return; }
    setMobileErr(""); setMobileOtpStep(true);
    setMobileOtp(["", "", "", "", "", ""]); setMobileOtpErr("");
    setTimeout(() => mobileRefs.current[0]?.focus(), 100);
    toast.info("OTP sent to your mobile number.");
  };

  const handleVerifyMobileOtp = () => {
    const val = mobileOtp.join("");
    if (val.length < 6) { setMobileOtpErr("Enter complete 6-digit OTP"); return; }
    if (val === "123456") {
      setMobileOtpStep(false); setMobileVerified(true);
      toast.success("Mobile verified! Two-step verification enabled.");
    } else { setMobileOtpErr("Invalid OTP. Please try again."); }
  };

  const OtpBoxes = ({ otp, setOtp, otpErr, setOtpErr, refs }) => (
    <Box>
      <Box display="flex" gap={1} justifyContent="center" mb={1}>
        {otp.map((digit, idx) => (
          <Box key={idx} component="input" inputMode="numeric" maxLength={1} value={digit}
            ref={(el) => (refs.current[idx] = el)}
            onChange={(e) => handleOtpChange(otp, setOtp, setOtpErr, refs, idx, e.target.value)}
            onKeyDown={(e) => handleOtpKeyDown(otp, refs, idx, e)}
            sx={{
              width: 44, height: 50, textAlign: "center",
              fontSize: "1.2rem", fontWeight: 700, color: "#1e293b",
              border: `2px solid ${otpErr ? "#ef4444" : digit ? "#023861" : "rgba(2,56,97,0.2)"}`,
              borderRadius: "10px", bgcolor: "#fff", outline: "none",
              "&:focus": { borderColor: "#023861", boxShadow: "0 0 0 3px rgba(2,56,97,0.1)" },
            }}
          />
        ))}
      </Box>
      {otpErr && <Typography fontSize="0.75rem" color="#ef4444" textAlign="center" mb={0.5}>{otpErr}</Typography>}
    </Box>
  );

  const btnSx = { borderRadius: "8px", textTransform: "none", fontWeight: 600, fontSize: "0.85rem" };
  const gradBtn = { ...btnSx, background: "linear-gradient(90deg, #023861, #035a96)", "&:hover": { background: "linear-gradient(90deg, #011f3d, #023861)" } };

  return (
    <Box>
      {/* Page Header */}
      <Box display="flex" alignItems="center" gap={1.5} mb={3}>
        <Box sx={{ width: 42, height: 42, borderRadius: "12px", bgcolor: "rgba(2,56,97,0.07)", border: "1px solid rgba(2,56,97,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <VerifiedUserIcon sx={{ fontSize: "1.2rem", color: "#023861" }} />
        </Box>
        <Box>
          <Typography fontWeight={800} fontSize="1.30rem" color="#1e293b">Two Step Verification</Typography>
          <Typography fontSize="0.78rem" color="#94a3b8">Secure your account with an extra verification step</Typography>
        </Box>
      </Box>

      <Divider sx={{ mb: 3, borderColor: "rgba(2,56,97,0.07)" }} />

      {/* Toggle Status Card */}
      <Box sx={{ bgcolor: enabled ? "rgba(22,163,74,0.05)" : "#f8fafc", borderRadius: "14px", border: `1px solid ${enabled ? "rgba(22,163,74,0.2)" : "rgba(2,56,97,0.08)"}`, p: 2.5, mb: 3, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Box display="flex" alignItems="center" gap={1.5}>
          <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: enabled ? "#16a34a" : "#cbd5e1", flexShrink: 0 }} />
          <Box>
            <Typography fontWeight={700} fontSize="0.95rem" color={enabled ? "#16a34a" : "#1e293b"}>
              {enabled ? "Two Step Verification is Enabled" : "Two Step Verification is Disabled"}
            </Typography>
            <Typography fontSize="0.75rem" color="#94a3b8" mt={0.2}>
              {enabled ? "Your account is protected. OTP required on every login." : "Verify your email or mobile to auto-enable."}
            </Typography>
          </Box>
        </Box>
        <Switch
          checked={enabled}
          onChange={(e) => {
            if (!e.target.checked) {
              setEnabled(false);
              toast.info("Two-step verification disabled.");
            }
          }}
          sx={{
            "& .MuiSwitch-switchBase.Mui-checked": { color: "#023861" },
            "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: "#023861" },
          }}
        />
      </Box>

      {/* Email Verification Card */}
      <Box sx={{ ...cardSx }}>
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
          <SectionHeader
            icon={<EmailIcon sx={{ fontSize: "1.1rem", color: "#023861" }} />}
            title="Email Verification"
            subtitle="Verify your email to enable two-step verification"
          />
          {emailVerified && (
            <Chip label="Verified" size="small" icon={<CheckCircleOutlineIcon sx={{ fontSize: "0.9rem !important", color: "#16a34a !important" }} />}
              sx={{ bgcolor: "rgba(22,163,74,0.08)", color: "#16a34a", fontWeight: 700, fontSize: "0.75rem", border: "1px solid rgba(22,163,74,0.2)", borderRadius: "8px" }} />
          )}
        </Box>

        {emailVerified ? (
          <Box display="flex" alignItems="center" justifyContent="space-between"
            sx={{ bgcolor: "#fff", borderRadius: "10px", border: "1px solid rgba(22,163,74,0.15)", px: 2.5, py: 1.5 }}>
            <Typography fontSize="0.88rem" color="#1e293b" fontWeight={600}>{emailVal}</Typography>
            <Button size="small" variant="outlined" onClick={() => { setEmailVerified(false); setEmailVal(""); if (!mobileVerified) setEnabled(false); }}
              sx={{ ...btnSx, borderColor: "#fca5a5", color: "#ef4444", fontSize: "0.78rem", "&:hover": { borderColor: "#ef4444", bgcolor: "rgba(239,68,68,0.04)" } }}>
              Remove
            </Button>
          </Box>
        ) : !emailOtpStep ? (
          <Box display="flex" gap={1.5} alignItems="flex-start">
            <TextField
              label="Email Address" value={emailVal} size="small"
              error={!!emailErr} helperText={emailErr}
              onChange={(e) => { setEmailVal(e.target.value); setEmailErr(""); }}
              InputProps={{ startAdornment: <InputAdornment position="start"><EmailIcon sx={{ fontSize: "1rem", color: "#94a3b8" }} /></InputAdornment> }}
              sx={{ flex: 1, ...fieldSxRecovery }}
            />
            <Button variant="contained" size="small" onClick={handleSendEmailOtp} sx={{ ...gradBtn, px: 2, py: 1, mt: 0.1, whiteSpace: "nowrap" }}>
              Send OTP
            </Button>
          </Box>
        ) : (
          <Box sx={{ bgcolor: "rgba(2,56,97,0.03)", borderRadius: "12px", border: "1px solid rgba(2,56,97,0.1)", p: 2.5 }}>
            <Typography fontSize="0.82rem" color="#64748b" mb={2}>
              OTP sent to <strong>{emailVal}</strong>
            </Typography>
            <OtpBoxes otp={emailOtp} setOtp={setEmailOtp} otpErr={emailOtpErr} setOtpErr={setEmailOtpErr} refs={emailRefs} />
            <Box display="flex" alignItems="center" justifyContent="space-between" mt={1.5}>
              <Typography fontSize="0.75rem" color={emailTimer > 0 ? "#94a3b8" : "#023861"} fontWeight={600}>
                {emailTimer > 0 ? `Resend in ${emailTimer}s` : (
                  <Box component="span" sx={{ cursor: "pointer", textDecoration: "underline" }}
                    onClick={() => { setEmailTimer(60); setEmailOtp(["", "", "", "", "", ""]); setEmailOtpErr(""); }}>
                    Resend OTP
                  </Box>
                )}
              </Typography>
              <Box display="flex" gap={1}>
                <Button size="small" variant="outlined" onClick={() => { setEmailOtpStep(false); setEmailOtpErr(""); }}
                  sx={{ ...btnSx, borderColor: "#e2e8f0", color: "#64748b", "&:hover": { borderColor: "#94a3b8" } }}>Cancel</Button>
                <Button size="small" variant="contained" onClick={handleVerifyEmailOtp} sx={gradBtn}>Verify</Button>
              </Box>
            </Box>
          </Box>
        )}
      </Box>

      {/* Mobile Verification Card */}
      <Box sx={{ ...cardSx, mb: 0 }}>
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
          <SectionHeader
            icon={<PhoneIcon sx={{ fontSize: "1.1rem", color: "#023861" }} />}
            title="Mobile Verification"
            subtitle="Verify your mobile number to enable two-step verification"
          />
          {mobileVerified && (
            <Chip label="Verified" size="small" icon={<CheckCircleOutlineIcon sx={{ fontSize: "0.9rem !important", color: "#16a34a !important" }} />}
              sx={{ bgcolor: "rgba(22,163,74,0.08)", color: "#16a34a", fontWeight: 700, fontSize: "0.75rem", border: "1px solid rgba(22,163,74,0.2)", borderRadius: "8px" }} />
          )}
        </Box>

        {mobileVerified ? (
          <Box display="flex" alignItems="center" justifyContent="space-between"
            sx={{ bgcolor: "#fff", borderRadius: "10px", border: "1px solid rgba(22,163,74,0.15)", px: 2.5, py: 1.5 }}>
            <Typography fontSize="0.88rem" color="#1e293b" fontWeight={600}>{mobileVal}</Typography>
            <Button size="small" variant="outlined" onClick={() => { setMobileVerified(false); setMobileVal(""); if (!emailVerified) setEnabled(false); }}
              sx={{ ...btnSx, borderColor: "#fca5a5", color: "#ef4444", fontSize: "0.78rem", "&:hover": { borderColor: "#ef4444", bgcolor: "rgba(239,68,68,0.04)" } }}>
              Remove
            </Button>
          </Box>
        ) : !mobileOtpStep ? (
          <Box display="flex" gap={1.5} alignItems="flex-start">
            <TextField
              label="Mobile Number" value={mobileVal} size="small"
              error={!!mobileErr} helperText={mobileErr}
              onChange={(e) => { setMobileVal(e.target.value); setMobileErr(""); }}
              InputProps={{ startAdornment: <InputAdornment position="start"><PhoneIcon sx={{ fontSize: "1rem", color: "#94a3b8" }} /></InputAdornment> }}
              sx={{ flex: 1, ...fieldSxRecovery }}
            />
            <Button variant="contained" size="small" onClick={handleSendMobileOtp} sx={{ ...gradBtn, px: 2, py: 1, mt: 0.1, whiteSpace: "nowrap" }}>
              Send OTP
            </Button>
          </Box>
        ) : (
          <Box sx={{ bgcolor: "rgba(2,56,97,0.03)", borderRadius: "12px", border: "1px solid rgba(2,56,97,0.1)", p: 2.5 }}>
            <Typography fontSize="0.82rem" color="#64748b" mb={2}>
              OTP sent to <strong>{mobileVal}</strong>
            </Typography>
            <OtpBoxes otp={mobileOtp} setOtp={setMobileOtp} otpErr={mobileOtpErr} setOtpErr={setMobileOtpErr} refs={mobileRefs} />
            <Box display="flex" alignItems="center" justifyContent="space-between" mt={1.5}>
              <Typography fontSize="0.75rem" color={mobileTimer > 0 ? "#94a3b8" : "#023861"} fontWeight={600}>
                {mobileTimer > 0 ? `Resend in ${mobileTimer}s` : (
                  <Box component="span" sx={{ cursor: "pointer", textDecoration: "underline" }}
                    onClick={() => { setMobileTimer(60); setMobileOtp(["", "", "", "", "", ""]); setMobileOtpErr(""); }}>
                    Resend OTP
                  </Box>
                )}
              </Typography>
              <Box display="flex" gap={1}>
                <Button size="small" variant="outlined" onClick={() => { setMobileOtpStep(false); setMobileOtpErr(""); }}
                  sx={{ ...btnSx, borderColor: "#e2e8f0", color: "#64748b", "&:hover": { borderColor: "#94a3b8" } }}>Cancel</Button>
                <Button size="small" variant="contained" onClick={handleVerifyMobileOtp} sx={gradBtn}>Verify</Button>
              </Box>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}

const sectionMap = {
  'User Profile': ProfileSection,
  'Recovery Options': RecoverySection,
  'Two Step Verification': TwoStepSection,
  'Change Password': ChangePasswordSection,
};

export default function UserProfile() {
  const location = useLocation();
  const navigate = useNavigate();
  const hashLabel = decodeURIComponent(location.hash.replace("#", ""));
  const active = sectionMap[hashLabel] ? hashLabel : "UserProfile";
  const ActiveSection = sectionMap[active] || ProfileSection;
  const setActive = (label) => navigate("#" + encodeURIComponent(label), { replace: true });

  return (
    <Box sx={{ display: "flex", bgcolor: "#f1f5f9", height: "100%", overflow: "hidden" }}>

      <Box sx={{
        width: SIDEBAR_WIDTH, flexShrink: 0, bgcolor: "#fff",
        borderRight: "1px solid rgba(2,56,97,0.07)",
        display: "flex", flexDirection: "column", height: "100%",
      }}>
        <Box px={2.5} pt={3} pb={2} sx={{ borderBottom: "1px solid rgba(2,56,97,0.07)", flexShrink: 0 }}>
          <Typography fontWeight={800} fontSize="1.05rem" color="#0f172a">Account Settings</Typography>
        </Box>

        <List disablePadding sx={{ pt: 1.5, flex: 1 }}>
          {navItems.map(({ label, icon }) => (
            <ListItemButton key={label} selected={active === label} onClick={() => setActive(label)}
              sx={{
                mx: 1.5, mb: 0.5, borderRadius: "10px", py: 1,
                "&.Mui-selected": {
                  bgcolor: "rgba(2,56,97,0.07)",
                  "& .MuiListItemIcon-root": { color: "#023861" },
                  "& .MuiListItemText-primary": { color: "#023861", fontWeight: 850 },
                },
                "&:hover": { bgcolor: "rgba(2,56,97,0.04)" },
              }}
            > 
              <ListItemIcon sx={{ minWidth: 34, color: "#94a3b8" }}>{icon}</ListItemIcon>
              <ListItemText primary={label} primaryTypographyProps={{ fontSize: "0.875rem", fontWeight: 500 }} />
            </ListItemButton>
          ))}
        </List>

        <Box px={2.5} py={2} sx={{ borderTop: "1px solid rgba(2,56,97,0.07)", flexShrink: 0 }}>
          <Typography fontSize="0.68rem" color="#cbd5e1" fontWeight={500} textAlign="center">
            RTMS &copy; {new Date().getFullYear()}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ flex: 1, p: 1, overflowY: "auto", display: "flex", flexDirection: "column" }}>
        <Box sx={{
          bgcolor: "#fff", borderRadius: "5px",
          p: { xs: 3, sm: 3.5 },
          boxShadow: "0 1px 16px rgba(2,56,97,0.07)",
          border: "1px solid rgba(2,56,97,0.06)",
          flex: 1,
        }}>
          <ActiveSection />
        </Box>
      </Box>
        
    </Box>
  );
}