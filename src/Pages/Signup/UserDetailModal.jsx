import React, { useState } from "react";
import {
  Dialog, DialogContent, Box, Typography, Avatar,
  TextField, Button, IconButton, Divider,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import BlockRoundedIcon from "@mui/icons-material/BlockRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import MarkEmailReadRoundedIcon from "@mui/icons-material/MarkEmailReadRounded";

const STATUS_CFG = {
  Active:    { bg: "#dcfce7", color: "#15803d", dot: "#22c55e" },
  Inactive:  { bg: "#fff7ed", color: "#c2410c", dot: "#f97316" },
  Suspended: { bg: "#fef2f2", color: "#b91c1c", dot: "#ef4444" },
};

function DetailItem({ icon, label, value }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, py: 1.1, px: 2 }}>
      <Box sx={{
        width: 34, height: 34, borderRadius: "9px",
        bgcolor: "rgba(3,90,150,0.07)",
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      }}>
        {React.cloneElement(icon, { sx: { fontSize: "1rem", color: "#035a96" } })}
      </Box>
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography sx={{ fontSize: "0.63rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 0.7, lineHeight: 1 }}>
          {label}
        </Typography>
        <Typography sx={{ fontSize: "0.84rem", fontWeight: 500, color: "#1e293b", mt: 0.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {value}
        </Typography>
      </Box>
    </Box>
  );
}

export default function UserDetailModal({ user, onClose, onStatusChange }) {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  if (!user) return null;

  const sc = STATUS_CFG[user.status] || STATUS_CFG.Inactive;

  const handleSend = () => {
    if (!message.trim()) return;
    setSent(true);
    setTimeout(() => { setSent(false); setMessage(""); }, 2500);
  };

  return (
    <Dialog
      open={!!user}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      scroll="paper"
      PaperProps={{
        sx: {
          borderRadius: "20px",
          overflow: "visible",
          boxShadow: "0 32px 80px rgba(2,56,97,0.22)",
          bgcolor: "#f1f5f9",
          m: 2,
        },
      }}
    >
      {/* ── BANNER + AVATAR (no overlap trick, all inside) ── */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #012d50 0%, #023861 50%, #035a96 100%)",
          borderRadius: "20px 20px 0 0",
          pt: 2.5, pb: 3, px: 2.5,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* bg circles */}
        <Box sx={{ position: "absolute", top: -40, right: -40, width: 140, height: 140, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.04)", pointerEvents: "none" }} />
        <Box sx={{ position: "absolute", bottom: -20, left: -20, width: 90, height: 90, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.03)", pointerEvents: "none" }} />

        {/* close btn */}
        <IconButton
          onClick={onClose}
          size="small"
          sx={{
            position: "absolute", top: 10, right: 10, zIndex: 2,
            color: "rgba(255,255,255,0.65)",
            "&:hover": { bgcolor: "rgba(255,255,255,0.12)", color: "#fff" },
          }}
        >
          <CloseRoundedIcon sx={{ fontSize: "1.1rem" }} />
        </IconButton>

        {/* avatar + name row */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box sx={{ position: "relative", flexShrink: 0 }}>
            <Avatar
              sx={{
                width: 72, height: 72,
                bgcolor: user.avatarColor,
                fontSize: "1.4rem", fontWeight: 800,
                border: "3px solid rgba(255,255,255,0.25)",
                boxShadow: `0 8px 24px rgba(0,0,0,0.3)`,
              }}
            >
              {user.avatar}
            </Avatar>
            <Box sx={{
              position: "absolute", bottom: 3, right: 3,
              width: 14, height: 14, borderRadius: "50%",
              bgcolor: sc.dot, border: "2.5px solid #023861",
            }} />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            {/* <Typography sx={{ fontSize: "0.6rem", fontWeight: 700, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1.4, mb: 0.3 }}>
              User Profile
            </Typography> */}
            <Typography sx={{ fontSize: "1.15rem", fontWeight: 800, color: "#fff", lineHeight: 1.2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {user.name}
            </Typography>
            <Typography sx={{ fontSize: "0.73rem", color: "rgba(255,255,255,0.55)", mt: 0.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {user.position} · ID-{String(user.id).padStart(4, "0")}
            </Typography>
            {/* status badge */}
            <Box sx={{
              display: "inline-flex", alignItems: "center", gap: 0.6,
              mt: 0.8, px: 1.2, py: 0.35,
              bgcolor: "rgba(255,255,255,0.12)",
              borderRadius: "20px",
              border: "1px solid rgba(255,255,255,0.15)",
            }}>
              <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: sc.dot }} />
              <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#fff" }}>
                {user.status}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* ── SCROLLABLE CONTENT ── */}
      <DialogContent
        sx={{
          p: 0,
          bgcolor: "#f1f5f9",
          overflowY: "auto",
          "&::-webkit-scrollbar": { width: 4 },
          "&::-webkit-scrollbar-track": { bgcolor: "transparent" },
          "&::-webkit-scrollbar-thumb": { bgcolor: "#cbd5e1", borderRadius: 4 },
        }}
      >
        {/* ── DETAILS CARD ── */}
        <Box sx={{ px: 2, pt: 2, pb: 0 }}>
          <Box sx={{
            bgcolor: "#fff",
            borderRadius: "14px",
            boxShadow: "0 2px 10px rgba(2,56,97,0.07)",
            overflow: "hidden",
          }}>
            <Box sx={{ px: 2, pt: 1.5, pb: 0.5 }}>
              <Typography sx={{ fontSize: "0.62rem", fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1 }}>
                Contact & Info
              </Typography>
            </Box>
            <DetailItem icon={<EmailOutlinedIcon />} label="Email Address" value={user.email} />
            <Divider sx={{ mx: 2, borderColor: "#f1f5f9" }} />
            <DetailItem icon={<PhoneOutlinedIcon />} label="Mobile" value={user.mobile} />
            <Divider sx={{ mx: 2, borderColor: "#f1f5f9" }} />
            <DetailItem icon={<LocationOnOutlinedIcon />} label="Location" value={user.location} />
            <Divider sx={{ mx: 2, borderColor: "#f1f5f9" }} />
            <DetailItem icon={<AccountTreeOutlinedIcon />} label="Department" value={user.department} />
            <Divider sx={{ mx: 2, borderColor: "#f1f5f9" }} />
            <DetailItem icon={<BadgeOutlinedIcon />} label="Position" value={user.position} />
            <Divider sx={{ mx: 2, borderColor: "#f1f5f9" }} />
            <DetailItem icon={<CalendarTodayOutlinedIcon />} label="Joined On" value={user.createdAt} />
          </Box>
        </Box>

        {/* ── MESSAGE BOX ── */}
        <Box sx={{ px: 2, pt: 2, pb: 0 }}>
          <Box sx={{
            bgcolor: "#fff",
            borderRadius: "14px",
            boxShadow: "0 2px 10px rgba(2,56,97,0.07)",
            p: 2,
          }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <Box sx={{
                width: 30, height: 30, borderRadius: "8px",
                background: "linear-gradient(135deg,#023861,#035a96)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <MarkEmailReadRoundedIcon sx={{ fontSize: "1rem", color: "#fff" }} />
              </Box>
              <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, color: "#023861" }}>
                Send Message
              </Typography>
            </Box>

            <TextField
              fullWidth
              multiline
              rows={3}
              placeholder={`Type a message to ${user.name.split(" ")[0]}...`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              size="small"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  fontSize: "0.83rem",
                  bgcolor: "#f8fafc",
                  "& fieldset": { borderColor: "#e2e8f0" },
                  "&:hover fieldset": { borderColor: "#035a96" },
                  "&.Mui-focused fieldset": { borderColor: "#023861", borderWidth: 2 },
                },
              }}
            />

            <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1.2 }}>
              <Button
                size="small"
                variant="contained"
                endIcon={sent
                  ? <MarkEmailReadRoundedIcon sx={{ fontSize: "0.9rem" }} />
                  : <SendRoundedIcon sx={{ fontSize: "0.9rem" }} />
                }
                onClick={handleSend}
                disabled={!message.trim()}
                sx={{
                  background: sent
                    ? "linear-gradient(90deg,#15803d,#16a34a)"
                    : "linear-gradient(90deg,#023861,#035a96)",
                  borderRadius: "9px", textTransform: "none", fontWeight: 700,
                  fontSize: "0.78rem", px: 2.2, py: 0.85,
                  boxShadow: sent ? "0 4px 12px rgba(21,128,61,0.3)" : "0 4px 12px rgba(2,56,97,0.25)",
                  transition: "all 0.3s",
                  "&:hover": {
                    background: sent
                      ? "linear-gradient(90deg,#166534,#15803d)"
                      : "linear-gradient(90deg,#011f3d,#023861)",
                  },
                  "&.Mui-disabled": { bgcolor: "#e2e8f0", color: "#94a3b8", boxShadow: "none" },
                }}
              >
                {sent ? "Sent!" : "Send Message"}
              </Button>
            </Box>
          </Box>
        </Box>

        {/* ── ACTION BUTTONS ── */}
        <Box sx={{ px: 2, pt: 2, pb: 2.5, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5 }}>
          <Button
            fullWidth
            startIcon={<CheckCircleRoundedIcon />}
            onClick={() => onStatusChange(user.id, "Active")}
            disabled={user.status === "Active"}
            sx={{
              borderRadius: "12px", textTransform: "none", fontWeight: 700,
              fontSize: "0.82rem", py: 1.3,
              ...(user.status === "Active"
                ? {
                    border: "2px solid #22c55e", color: "#15803d", bgcolor: "#dcfce7",
                    "&.Mui-disabled": { border: "2px solid #22c55e", color: "#15803d", bgcolor: "#dcfce7" },
                  }
                : {
                    background: "linear-gradient(135deg,#15803d,#16a34a)", color: "#fff",
                    boxShadow: "0 6px 18px rgba(21,128,61,0.3)",
                    "&:hover": { background: "linear-gradient(135deg,#166534,#15803d)" },
                  }),
            }}
          >
            {user.status === "Active" ? "✓ Active" : "Activate"}
          </Button>

          <Button
            fullWidth
            startIcon={<BlockRoundedIcon />}
            onClick={() => onStatusChange(user.id, "Inactive")}
            disabled={user.status === "Inactive"}
            sx={{
              borderRadius: "12px", textTransform: "none", fontWeight: 700,
              fontSize: "0.82rem", py: 1.3,
              ...(user.status === "Inactive"
                ? {
                    border: "2px solid #f97316", color: "#c2410c", bgcolor: "#fff7ed",
                    "&.Mui-disabled": { border: "2px solid #f97316", color: "#c2410c", bgcolor: "#fff7ed" },
                  }
                : {
                    background: "linear-gradient(135deg,#b91c1c,#dc2626)", color: "#fff",
                    boxShadow: "0 6px 18px rgba(185,28,28,0.3)",
                    "&:hover": { background: "linear-gradient(135deg,#991b1b,#b91c1c)" },
                  }),
            }}
          >
            {user.status === "Inactive" ? "✗ Inactive" : "Deactivate"}
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
