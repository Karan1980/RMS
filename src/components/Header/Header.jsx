import React from "react";
import logo from "/assets/logo.svg";
import { Grid, Typography, Box, Divider } from "@mui/material";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #011f3d 0%, #023861 50%, #035a96 100%)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
          color: "#fff",
          p: 0.5,
          flexWrap: "nowrap",
        }}
      >
        <Box display="flex" alignItems="center" gap={1} sx={{ minWidth: 0 }}>
          <Box
            flexShrink={0}
            onClick={() => navigate("/")}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "rgba(255,255,255,0.08)",
              borderRadius: "10px",
              p: 0,
              mr: 1,
              border: "1px solid rgba(255,255,255,0.15)",
              cursor: "pointer",
              "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
            }}
          >
            <img src={logo} style={{ width: "4rem", height: "4rem" }} />
          </Box>
          {/* Foxboro */}
          {/* Foxboro */}
          <Box>
            <Typography
              sx={{
                fontSize: { xs: "0.85rem", sm: "1.2rem", md: "1.35rem", lg: "1.5rem" },
                fontWeight: 700,
                letterSpacing: { xs: 0, sm: 0.5 },
                lineHeight: 1.3,
                textShadow: "0 1px 4px rgba(0,0,0,0.3)",
              }}
            >
              Oil and Natural Gas Corporation Limited
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 0.3 }}>
              <Typography
                sx={{
                  fontSize: { xs: "0.68rem", sm: "0.9rem", md: "0.95rem" },
                  color: "#b8d9f0",
                  letterSpacing: { xs: 0.5, sm: 1.5 },
                  fontWeight: 400,
                  textTransform: "uppercase",
                }}
              >
                Real Time Well Monitoring System
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box sx={{ flexShrink: 0, pr: { xs: 1, sm: 2 }, display: { xs: "none", sm: "block" } }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 0.4,
              background: "linear-gradient(135deg, rgba(240,165,0,0.15), rgba(240,165,0,0.05))",
              border: "1.5px solid #f0a500",
              borderRadius: "12px",
              px: { xs: 2, sm: 2.5 },
              py: { xs: 0.6, sm: 1 },
              cursor: "pointer",
              transition: "all 0.25s ease",
              "&:hover": {
                background: "linear-gradient(135deg, rgba(240,165,0,0.3), rgba(240,165,0,0.1))",
                transform: "translateY(-1px)",
                boxShadow: "0 4px 14px rgba(240,165,0,0.35)",
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
              <PhoneInTalkIcon sx={{ fontSize: { xs: "1.1rem", sm: "1.4rem" }, color: "#f0a500" }} />
              <Typography
                sx={{
                  fontSize: { xs: "0.78rem", sm: "0.95rem", md: "1rem" },
                  fontWeight: 800,
                  letterSpacing: 2,
                  color: "##061112",
                }}
              >
                HELPDESK
              </Typography>
            </Box>
            <Typography
              sx={{
                fontSize: { xs: "0.6rem", sm: "0.7rem" },
                color: "#f0a500",
                letterSpacing: 0.5,
                fontWeight: 500,
              }}
            >
              24/7 Support Available
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default Header;
