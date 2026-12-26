import React, { useState } from "react";
import { Box, Button, Card, CardContent, TextField, Typography, InputAdornment } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import LockResetIcon from "@mui/icons-material/LockReset";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SendIcon from "@mui/icons-material/Send";
import PageContainer from "../../components/HOC/PageContainer";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { setForgotDetails } from "../../apis/authSlice";
import { forgotPassword } from "../../apis/Service";
import { toast } from "react-toastify";

export default function Forgot() {
  const [formValues, setFormValues] = useState({ email: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleInputs = (e) => {
    setFormValues((prev) => ({ ...prev, [e.target?.name]: e.target?.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // const response = await forgotPassword(formValues);
      const response = { success: true, message: "OTP Sent (Mock)" };
      if (response.success) {
        dispatch(setForgotDetails({ email: formValues.email }));
        toast.success("OTP Sent Successfully!");
        navigate("/Reset");
      } else {
        toast.error(response.message || "Invalid Email");
      }
    } catch (error) {
      console.error(error);
      toast.error("Forgot Password Failed.");
    }
  };

  return (
    <PageContainer showheader showfooter className="bgImg">
      <Box display="flex" justifyContent="center" alignItems="center" px={2} sx={{ flex: 1 }}>
        <Card sx={{
          width: { xs: "100%", sm: 420 },
          background: "linear-gradient(160deg, #ffffff 0%, #eaf4fb 100%)",
          boxShadow: "0 8px 32px rgba(2,56,97,0.18)",
          borderRadius: "16px",
          border: "1px solid rgba(2,56,97,0.1)",
          overflow: "hidden",
        }}>
          <CardContent sx={{ px: { xs: 3, sm: 4 }, py: { xs: 3, sm: 4 } }}>

            {/* Icon */}
            <Box textAlign="center" mb={3}>
              <Box sx={{
                width: 64, height: 64, borderRadius: "50%",
                background: "linear-gradient(135deg, #023861, #035a96)",
                display: "flex", alignItems: "center", justifyContent: "center",
                mx: "auto", mb: 1.5,
                boxShadow: "0 4px 18px rgba(2,56,97,0.35)",
              }}>
                <LockResetIcon sx={{ color: "#fff", fontSize: "2rem" }} />
              </Box>
              <Typography sx={{ fontSize: { xs: "1.4rem", sm: "1.6rem" }, fontWeight: 700, color: "#023861", lineHeight: 1.2 }}>
                Forgot Password?
              </Typography>
              <Typography sx={{ fontSize: "0.78rem", color: "#64748b", mt: 0.8, lineHeight: 1.5 }}>
                Enter your registered email and we'll send you a verification code.
              </Typography>
            </Box>

            {/* Divider */}
            <Box sx={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(2,56,97,0.15), transparent)", mb: 3 }} />

            <form onSubmit={handleSubmit}>
              <Box display="flex" flexDirection="column" gap={2.5}>

                <TextField
                  label="Email Address"
                  name="email"
                  type="email"
                  variant="outlined"
                  size="small"
                  value={formValues.email}
                  onChange={handleInputs}
                  required
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon sx={{ color: "#023861", fontSize: "1.1rem" }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      fontSize: "0.85rem", borderRadius: "8px",
                      "&:hover fieldset": { borderColor: "#035a96" },
                      "&.Mui-focused fieldset": { borderColor: "#023861" },
                    },
                    "& .MuiInputLabel-root.Mui-focused": { color: "#023861" },
                    "& .MuiInputLabel-root": { fontSize: "0.85rem" },
                  }}
                />

                <Button
                  variant="contained"
                  fullWidth
                  type="submit"
                  endIcon={<SendIcon sx={{ fontSize: "1rem" }} />}
                  sx={{
                    py: 1.2,
                    background: "linear-gradient(90deg, #023861, #035a96)",
                    borderRadius: "8px", fontWeight: 700, letterSpacing: 0.8,
                    fontSize: "0.92rem", textTransform: "none",
                    boxShadow: "0 4px 14px rgba(2,56,97,0.35)",
                    "&:hover": { background: "linear-gradient(90deg, #011f3d, #023861)", boxShadow: "0 6px 18px rgba(2,56,97,0.45)" },
                  }}
                >
                  Send Verification Code
                </Button>

                <Box textAlign="center">
                  <Link to="/" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "4px", color: "#023861", fontSize: "0.82rem", fontWeight: 600 }}>
                    <ArrowBackIcon sx={{ fontSize: "0.9rem" }} />
                    Back to Login
                  </Link>
                </Box>

              </Box>
            </form>
          </CardContent>
        </Card>
      </Box>
    </PageContainer>
  );
}
