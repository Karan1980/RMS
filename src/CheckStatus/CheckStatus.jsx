import React, { useRef, useState } from "react";
import {
  Box, Button, Card, Chip, Divider, Grid, Typography, Avatar,
} from "@mui/material";
import { useSelector } from "react-redux";
import PageContainer from "../components/HOC/PageContainer";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import CallIcon from "@mui/icons-material/Call";
import BadgeIcon from "@mui/icons-material/Badge";
import BusinessIcon from "@mui/icons-material/Business";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import LockIcon from "@mui/icons-material/Lock";
import PortraitIcon from "@mui/icons-material/Portrait";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import GppBadIcon from "@mui/icons-material/GppBad";
import RateReviewIcon from "@mui/icons-material/RateReview";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";

const P = {
  bg: "#f0f4f8",
  border: "#e2e8f0",
  primary: "#023861",
  primaryLight: "#eaf2fb",
  text: "#1a2332",
  sub: "#64748b",
  radius: "16px",
  shadow: "0 4px 24px rgba(2,56,97,0.10)",
  sectionBg: "#f8fafc",
};

const STATUS_MAP = {
  approved: { label: "Approved", color: "#166534", bg: "#f0fdf4", border: "#86efac", icon: <TaskAltIcon sx={{ fontSize: "1.6rem" }} />, msg: "Your registration has been approved. Credentials have been sent to your email." },
  rejected: { label: "Not Approved", color: "#991b1b", bg: "#fff1f2", border: "#fca5a5", icon: <GppBadIcon sx={{ fontSize: "1.6rem" }} />, msg: "Your registration request was not approved. Please contact your administrator." },
  pending: { label: "Pending Review", color: "#92400e", bg: "#fffbeb", border: "#fcd34d", icon: <PendingActionsIcon sx={{ fontSize: "1.6rem" }} />, msg: "Your registration is under review. You will be notified once a decision is made." },
  under_review: { label: "Under Review", color: "#1e40af", bg: "#eff6ff", border: "#93c5fd", icon: <RateReviewIcon sx={{ fontSize: "1.6rem" }} />, msg: "Your registration is currently being reviewed by the approvers." },
  clarification_required: { label: "Clarification Required", color: "#9a3412", bg: "#fff7ed", border: "#fdba74", icon: <HelpOutlineIcon sx={{ fontSize: "1.6rem" }} />, msg: "Additional information is required. Please submit the requested clarification below." },
};

const stepColor = (s) => s === true ? "#166534" : s === false ? "#991b1b" : "#92400e";
const stepBg   = (s) => s === true ? "#f0fdf4"  : s === false ? "#fff1f2"  : "#fffbeb";
const stepBorder = (s) => s === true ? "#86efac" : s === false ? "#fca5a5" : "#fcd34d";

const StepDot = ({ s }) => (
  <Box sx={{ width: 32, height: 32, borderRadius: "50%", bgcolor: stepBg(s), border: `2px solid ${stepBorder(s)}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    {s === true  ? <CheckCircleIcon   sx={{ color: "#16a34a", fontSize: "1.1rem" }} /> :
     s === false ? <CancelIcon        sx={{ color: "#dc2626", fontSize: "1.1rem" }} /> :
                   <HourglassEmptyIcon sx={{ color: "#d97706", fontSize: "1.1rem" }} />}
  </Box>
);

const InfoField = ({ icon, label, value }) => (
  <Box sx={{ p: "10px 14px", borderRadius: "10px", border: `1px solid ${P.border}`, bgcolor: "#fff", display: "flex", alignItems: "flex-start", gap: 1.2, position: "relative" }}>
    <Box sx={{ color: P.primary, mt: "2px", flexShrink: 0 }}>{icon}</Box>
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <Typography sx={{ fontSize: "0.65rem", color: P.sub, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, mb: 0.2 }}>{label}</Typography>
      <Typography sx={{ fontSize: "0.86rem", color: P.text, fontWeight: 500, wordBreak: "break-word" }}>{value || "—"}</Typography>
    </Box>
    <LockIcon sx={{ fontSize: "0.7rem", color: "#cbd5e1", position: "absolute", top: 7, right: 7 }} />
  </Box>
);

const SecLabel = ({ title, subtitle }) => (
  <Box sx={{ mb: 2 }}>
    <Typography sx={{ fontSize: "1.2rem", fontWeight: 700, color: P.text }}>{title}</Typography>
    {subtitle && <Typography sx={{ fontSize: "0.75rem", color: P.sub, mt: 0.2 }}>{subtitle}</Typography>}
  </Box>
);

function CheckStatus() {
  const reduxData = useSelector((state) => state?.checkStatusAuth?.checkAuth);

  const username             = reduxData?.username             || "Vivek Sharma";
  const email                = reduxData?.email                || "vivek.spare@foxboro.in.co";
  const contactNumber        = reduxData?.contactNumber        || "+91 98765 43210";
  const employeeID           = reduxData?.employeeID           || "EMP-10245";
  const organizationName     = reduxData?.organizationName     || "Foxboro India Pvt. Ltd.";
  const department           = reduxData?.department           || "Instrumentation & Control";
  const roleInRTMS           = reduxData?.roleInRTMS           || "Field Engineer";
  const position             = reduxData?.position             || "Junior Engineer";
  const idCardPhoto          = reduxData?.idCardPhoto          || "";
  const passportPhoto        = reduxData?.passportPhoto        || "";
  const isApprovedByManager  = reduxData?.isApprovedByManager  ?? true;
  const isApprovedByOwner    = reduxData?.isApprovedByOwner    ?? null;
  const status               = reduxData?.status               || "clarification_required";
  const clarificationMessage = reduxData?.clarificationMessage || "Please provide the latest employee identification document and clarify the department assignment. Also attach a recent passport-size photograph.";
  const clarificationReviewer = reduxData?.clarificationReviewer || "Shivam Sharma";
  const clarificationPost    = reduxData?.clarificationPost    || "Senior Manager";
  const clarificationDate    = reduxData?.clarificationDate    || "12 Jul 2025, 10:45 AM";

  const [files, setFiles]                   = useState([]);
  const [clarificationText, setClarificationText] = useState("");
  const [dragOver, setDragOver]             = useState(false);
  const fileInputRef = useRef();

  const handleFiles = (incoming) =>
    setFiles((prev) => [...prev, ...Array.from(incoming).map((f) => ({ file: f, name: f.name, size: f.size, id: `${f.name}-${Date.now()}` }))]);

  const removeFile = (id) => setFiles((prev) => prev.filter((f) => f.id !== id));

  const formatSize = (b) =>
    b < 1024 ? `${b} B` : b < 1048576 ? `${(b / 1024).toFixed(1)} KB` : `${(b / 1048576).toFixed(1)} MB`;

  const steps = [
    {
      label: "Manager Approval", sublabel: "Level 1 Review", status: isApprovedByManager,
      detail: {
        name:    reduxData?.managerName    || "shivam Sharma",
        post:    reduxData?.managerPost    || "Senior Manager",
        email:   reduxData?.managerEmail   || "shivam.sharma@foxboro.in.co",
        contact: reduxData?.managerContact || "+91 98001 12345",
      },
    },
    {
      label: "Owner Approval", sublabel: "Level 2 Review", status: isApprovedByOwner,
      detail: {
        name:    reduxData?.ownerName    || "Monu Kumar",
        post:    reduxData?.ownerPost    || "Director – Operations",
        email:   reduxData?.ownerEmail   || "monu.kumar@foxboro.in.co",
        contact: reduxData?.ownerContact || "+91 99887 76543",
      },
    },
    {
      label: "Access Granted", sublabel: "Password Emailed", status: isApprovedByManager && isApprovedByOwner,
      detail: {
        name:  null,
        post:  null,
        email: email,
        contact: null,
      },
    },
  ];

  const overallStatus = status || (isApprovedByManager && isApprovedByOwner ? "approved" : isApprovedByManager === false || isApprovedByOwner === false ? "rejected" : "pending");
  const sc = STATUS_MAP[overallStatus] || STATUS_MAP.pending;
  const showClarification = overallStatus === "clarification_required";

  const infoRows = [
    { icon: <PersonIcon       sx={{ fontSize: "1rem" }} />, label: "Username",     value: username },
    { icon: <EmailIcon        sx={{ fontSize: "1rem" }} />, label: "Email",        value: email },
    { icon: <CallIcon         sx={{ fontSize: "1rem" }} />, label: "Contact",      value: contactNumber },
    { icon: <BadgeIcon        sx={{ fontSize: "1rem" }} />, label: "Employee ID",  value: employeeID },
    { icon: <BusinessIcon     sx={{ fontSize: "1rem" }} />, label: "Organization", value: organizationName },
    { icon: <AccountTreeIcon  sx={{ fontSize: "1rem" }} />, label: "Department",   value: department },
    { icon: <ManageAccountsIcon sx={{ fontSize: "1rem" }} />, label: "Role in RTMS", value: roleInRTMS },
    { icon: <BadgeIcon sx={{ fontSize: "1rem" }} />, label: "Position", value: position },
  ];

  return (
    <PageContainer showheader="true" showfooter="true" className="bgImg">
      <Box sx={{ p: { xs: 2, sm: 3 }, pb: { xs: 3, sm: 4 }, flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Box sx={{ maxWidth: "980px", mx: "auto" }}>
          <Card sx={{ borderRadius: P.radius, border: `1px solid ${P.border}`, boxShadow: P.shadow, overflow: "hidden", mb: 0 }}>
            <Box sx={{ p: { xs: 2, sm: 2.5 }, bgcolor: "#fff" }}>
              <SecLabel title="Registration Status"  />
              <Grid container spacing={2.5} alignItems="stretch">
                <Grid item xs={12} sm={4} sx={{ display: "flex" }}>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 2, width: "100%" }}>
                    {[
                      { src: idCardPhoto,   label: "ID Card Photo",   icon: <BadgeIcon   sx={{ fontSize: "1.8rem", color: "#94a3b8" }} /> },
                      { src: passportPhoto, label: "Passport Photo",  icon: <PortraitIcon sx={{ fontSize: "1.8rem", color: "#94a3b8" }} /> },
                    ].map(({ src, label, icon }) => (
                      <Box key={label} sx={{ flex: 1, border: `1px solid ${P.border}`, borderRadius: "10px", overflow: "hidden", bgcolor: P.sectionBg, display: "flex", flexDirection: "column" }}>
                        {src
                          ? <Box component="img" src={src} alt={label} sx={{ width: "100%", flex: 1, objectFit: "cover", display: "block", minHeight: 80 }} onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
                          : null}
                        <Box sx={{ display: src ? "none" : "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flex: 1, minHeight: 80, gap: 0.5 }}>
                          {icon}
                          <Typography sx={{ fontSize: "0.68rem", color: "#94a3b8" }}>No image</Typography>
                        </Box>
                        <Box sx={{ px: 1.5, py: 0.8, borderTop: `1px solid ${P.border}`, flexShrink: 0 }}>
                          <Typography sx={{ fontSize: "0.7rem", fontWeight: 600, color: P.sub, textAlign: "center" }}>{label}</Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Grid>
                <Grid item xs={12} sm={8} sx={{ display: "flex" }}>
                  <Grid container spacing={1.2} sx={{ alignContent: "flex-start", width: "100%" }}>
                    {infoRows.map((row) => (
                      <Grid item xs={12} sm={6} key={row.label}>
                        <InfoField icon={row.icon} label={row.label} value={row.value} />
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              </Grid>
            </Box>
            <Divider sx={{ borderColor: P.border }} />
            <Box sx={{ p: { xs: 2, sm: 2.5 }, bgcolor: P.sectionBg }}>
              <SecLabel title="Approval Timeline"  />
              <Box sx={{ display: { xs: "none", sm: "flex" }, alignItems: "flex-start" }}>
                {steps.map((step, i) => (
                  <React.Fragment key={i}>
                    <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 0.8, position: "relative" }}>
                      <Box sx={{ width: 44, height: 44, borderRadius: "50%", bgcolor: stepBg(step.status), border: `2.5px solid ${stepBorder(step.status)}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 0 4px ${stepBg(step.status)}`, position: "relative", zIndex: 1 }}>
                        {step.status === true  ? <CheckCircleIcon   sx={{ color: "#16a34a", fontSize: "1.3rem" }} /> :
                         step.status === false ? <CancelIcon        sx={{ color: "#dc2626", fontSize: "1.3rem" }} /> :
                                                 <HourglassEmptyIcon sx={{ color: "#d97706", fontSize: "1.3rem" }} />}
                      </Box>
                      {i < steps.length - 1 && (
                        <Box sx={{ position: "absolute", top: "21px", left: "50%", width: "100%", height: "2px", bgcolor: step.status === true ? "#16a34a" : P.border, zIndex: 0 }} />
                      )}
                      {step.detail?.name && (
                        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.3, mt: 0.5 }}>
                          <Typography sx={{ fontSize: "0.76rem", fontWeight: 700, color: P.text }}>{step.detail.name}</Typography>
                          {step.detail.post && <Typography sx={{ fontSize: "0.63rem", color: P.sub }}>{step.detail.post}</Typography>}
                        </Box>
                      )}
                      {step.detail?.email && (
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                          <EmailIcon sx={{ fontSize: "0.78rem", color: P.sub }} />
                          <Typography sx={{ fontSize: "0.7rem", color: P.sub }}>{step.detail.email}</Typography>
                        </Box>
                      )}
                      {step.detail?.contact && (
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                          <CallIcon sx={{ fontSize: "0.78rem", color: P.sub }} />
                          <Typography sx={{ fontSize: "0.7rem", color: P.sub }}>{step.detail.contact}</Typography>
                        </Box>
                      )}
                      {!step.detail?.name && (
                        <Typography sx={{ fontSize: "0.7rem", color: "#94a3b8", fontStyle: "italic" }}>No details available</Typography>
                      )}
                    </Box>

                  </React.Fragment>
                ))}
              </Box>
              <Box sx={{ display: { xs: "flex", sm: "none" }, flexDirection: "column" }}>
                {steps.map((step, i) => (
                  <Box key={i} sx={{ display: "flex", gap: 1.5 }}>
                    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                      <Box sx={{ width: 38, height: 38, borderRadius: "50%", bgcolor: stepBg(step.status), border: `2px solid ${stepBorder(step.status)}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        {step.status === true  ? <CheckCircleIcon   sx={{ color: "#16a34a", fontSize: "1.2rem" }} /> :
                         step.status === false ? <CancelIcon        sx={{ color: "#dc2626", fontSize: "1.2rem" }} /> :
                                                 <HourglassEmptyIcon sx={{ color: "#d97706", fontSize: "1.2rem" }} />}
                      </Box>
                      {i < steps.length - 1 && (
                        <Box sx={{ width: "2px", flex: 1, minHeight: 16, bgcolor: step.status === true ? "#86efac" : P.border, my: 0.5 }} />
                      )}
                    </Box>
                    <Box sx={{ flex: 1, pb: i < steps.length - 1 ? 2 : 0 }}>
                      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 0.8, mt: 0.5 }}>
                        <Box>
                          <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: P.text }}>{step.label}</Typography>
                          <Typography sx={{ fontSize: "0.65rem", color: P.sub }}>{step.sublabel}</Typography>
                        </Box>
                        <Chip size="small" label={step.status === true ? "Approved" : step.status === false ? "Not Approved" : "Pending"} sx={{ fontSize: "0.62rem", fontWeight: 700, height: 20, color: stepColor(step.status), bgcolor: stepBg(step.status), border: `1px solid ${stepBorder(step.status)}`, "& .MuiChip-label": { px: 1 } }} />
                      </Box>
                      <Box sx={{ border: `1px solid ${stepBorder(step.status)}`, borderRadius: "10px", bgcolor: "#fff", overflow: "hidden" }}>
                        <Box sx={{ px: 1.5, py: 1.2, display: "flex", flexDirection: "column", gap: 0.7 }}>
                          {step.detail?.name && (
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <Avatar sx={{ width: 26, height: 26, bgcolor: P.primaryLight, color: P.primary, fontSize: "0.72rem", fontWeight: 700 }}>{step.detail.name[0]}</Avatar>
                              <Box>
                                <Typography sx={{ fontSize: "0.76rem", fontWeight: 700, color: P.text }}>{step.detail.name}</Typography>
                                {step.detail.post && <Typography sx={{ fontSize: "0.63rem", color: P.sub }}>{step.detail.post}</Typography>}
                              </Box>
                            </Box>
                          )}
                          {step.detail?.email && (
                            <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                              <EmailIcon sx={{ fontSize: "0.78rem", color: P.sub }} />
                              <Typography sx={{ fontSize: "0.7rem", color: P.sub }}>{step.detail.email}</Typography>
                            </Box>
                          )}
                          {step.detail?.contact && (
                            <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                              <CallIcon sx={{ fontSize: "0.78rem", color: P.sub }} />
                              <Typography sx={{ fontSize: "0.7rem", color: P.sub }}>{step.detail.contact}</Typography>
                            </Box>
                          )}
                          {!step.detail?.name && (
                            <Typography sx={{ fontSize: "0.7rem", color: "#94a3b8", fontStyle: "italic" }}>No details available</Typography>
                          )}
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
            <Divider sx={{ borderColor: P.border }} />
            <Box sx={{ p: { xs: 2, sm: 2.5 }, bgcolor: "#fff" }}>
              <SecLabel title="Registration Status" />
              <Box sx={{ border: `1px solid ${P.border}`, borderRadius: "10px", p: "14px 16px", bgcolor: "#fff" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1.2 }}>
                  <Avatar sx={{ width: 32, height: 32, bgcolor: P.primaryLight, color: P.primary, fontSize: "0.82rem", fontWeight: 700 }}>
                    {clarificationReviewer?.[0] || "R"}
                  </Avatar>
                  <Box>
                    <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: P.text }}>{clarificationReviewer}</Typography>
                    <Typography sx={{ fontSize: "0.7rem", color: P.sub }}>{clarificationPost}</Typography>
                    {clarificationDate && (
                      <Typography sx={{ fontSize: "0.68rem", color: P.sub }}>{clarificationDate}</Typography>
                    )}
                  </Box>
                </Box>
                <Typography sx={{ fontSize: "0.83rem", color: P.text, lineHeight: 1.65 }}>
                  {clarificationMessage || "No clarification message provided."}
                </Typography>
              </Box>
            </Box>
            {showClarification && (
              <>
                <Divider sx={{ borderColor: P.border }} />
                <Box sx={{ p: { xs: 2, sm: 2.5 }, bgcolor: P.sectionBg }}>
                  <SecLabel title="Submit Clarification"  />
                  <Grid container spacing={2.5}>
                    <Grid item xs={12} md={12}>
                      <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 1.5, alignItems: "stretch", mb: 1.5 }}>
                        <Box
                          component="textarea"
                          value={clarificationText}
                          onChange={(e) => setClarificationText(e.target.value)}
                          placeholder="Add your clarification here..."
                          rows={6}
                          sx={{ flex: 1, resize: "none", border: `1px solid ${P.border}`, borderRadius: "8px", p: "10px 12px", fontSize: "0.83rem", fontFamily: "inherit", color: P.text, bgcolor: "#fff", outline: "none", boxSizing: "border-box", "&:focus": { borderColor: P.primary } }}
                        />
                        <Box sx={{ display: "flex", flexDirection: { xs: "row", sm: "column" }, gap: 1, flexShrink: 0 }}>
                          <Button variant="outlined" onClick={() => fileInputRef.current?.click()}
                            sx={{ borderColor: P.primary, color: P.primary, borderRadius: "8px", fontWeight: 600, fontSize: "0.83rem", textTransform: "none", px: 2.5, flex: 1, whiteSpace: "nowrap", "&:hover": { bgcolor: P.primaryLight } }}>
                            Upload Documents
                          </Button>
                          <Button variant="contained" disableElevation
                            sx={{ bgcolor: P.primary, borderRadius: "8px", fontWeight: 700, fontSize: "0.83rem", textTransform: "none", px: 2.5, flex: 1, whiteSpace: "nowrap", "&:hover": { bgcolor: "#011f3d" } }}>
                            Submit Clarification
                          </Button>
                        </Box>
                      </Box>
                      <input ref={fileInputRef} type="file" multiple style={{ display: "none" }} onChange={(e) => handleFiles(e.target.files)} />
                      {files.length > 0 && (
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.8 }}>
                          {files.map((f) => (
                            <Box key={f.id} sx={{ display: "flex", alignItems: "center", gap: 1.2, p: "7px 12px", border: `1px solid ${P.border}`, borderRadius: "8px", bgcolor: "#fff" }}>
                              <InsertDriveFileIcon sx={{ fontSize: "1rem", color: P.primary, flexShrink: 0 }} />
                              <Box sx={{ flex: 1, minWidth: 0 }}>
                                <Typography sx={{ fontSize: "0.78rem", fontWeight: 600, color: P.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</Typography>
                                <Typography sx={{ fontSize: "0.68rem", color: P.sub }}>{formatSize(f.size)}</Typography>
                              </Box>
                              <Box onClick={(e) => { e.stopPropagation(); removeFile(f.id); }} sx={{ cursor: "pointer", color: "#ef4444", display: "flex", "&:hover": { color: "#b91c1c" } }}>
                                <DeleteOutlineIcon sx={{ fontSize: "1rem" }} />
                              </Box>
                            </Box>
                          ))}
                        </Box>
                      )}
                    </Grid>
                  </Grid>
                </Box>
              </>
            )}
          </Card>
        </Box>
      </Box>
    </PageContainer>
  );
}

export default CheckStatus;
