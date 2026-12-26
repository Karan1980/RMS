import React, { useState } from "react";
import {
  Box, Button, Card, CardContent, TextField, Typography,
  InputAdornment, IconButton,
} from "@mui/material";
import LockResetIcon from "@mui/icons-material/LockReset";
import KeyIcon from "@mui/icons-material/Key";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
import PageContainer from "../HOC/PageContainer";
import { useDispatch, useSelector } from "react-redux";
import { useResetPasswordMutation } from "../../features/auth/api/authMutations";
import { clearForgotAuth, setForgotAuthenticated, setForgotEmailOtp } from "../../apis/authSlice";
import { toast } from "react-toastify";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    fontSize: "0.85rem",
    borderRadius: "8px",
    "&:hover fieldset": { borderColor: "#035a96" },
    "&.Mui-focused fieldset": { borderColor: "#023861" },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#023861" },
  "& .MuiInputLabel-root": { fontSize: "0.85rem" },
};

function Reset() {
  const [forgotOtp, setForgotOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { email } = useSelector((state) => state.forgotAuth);
  const resetPasswordMutation = useResetPasswordMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }
    try {
      const response = await resetPasswordMutation.mutateAsync({ email, newPassword, confirmPassword, otp: forgotOtp });
      if (response.success) {
        dispatch(setForgotEmailOtp(forgotOtp));
        dispatch(setForgotAuthenticated(true));
        toast.success("Password reset successful! Please log in.");
        navigate("/");
        dispatch(clearForgotAuth());
      } else {
        toast.error(response.message || "OTP does not match");
      }
    } catch (error) {
      console.error(error);
      toast.error("Password reset failed");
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

            {/* Icon + Title */}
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
                Reset Password
              </Typography>
              <Typography sx={{ fontSize: "0.78rem", color: "#64748b", mt: 0.8, lineHeight: 1.5 }}>
                Enter the verification code sent to your email and set a new password.
              </Typography>
            </Box>

            {/* Divider */}
            <Box sx={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(2,56,97,0.15), transparent)", mb: 3 }} />

            <form onSubmit={handleSubmit}>
              <Box display="flex" flexDirection="column" gap={2.5}>

                <TextField
                  label="Verification Code"
                  name="otp"
                  variant="outlined"
                  size="small"
                  value={forgotOtp}
                  onChange={(e) => setForgotOtp(e.target.value)}
                  required
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <KeyIcon sx={{ color: "#023861", fontSize: "1.1rem" }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSx}
                />

                <TextField
                  label="New Password"
                  variant="outlined"
                  size="small"
                  type={showPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  fullWidth
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                          {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSx}
                />

                <TextField
                  label="Confirm Password"
                  variant="outlined"
                  size="small"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  fullWidth
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end" size="small">
                          {showConfirmPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSx}
                />

                <Button
                  variant="contained"
                  fullWidth
                  type="submit"
                  disabled={resetPasswordMutation.isPending}
                  sx={{
                    py: 1.2,
                    background: "linear-gradient(90deg, #023861, #035a96)",
                    borderRadius: "8px", fontWeight: 700, letterSpacing: 0.8,
                    fontSize: "0.92rem", textTransform: "none",
                    boxShadow: "0 4px 14px rgba(2,56,97,0.35)",
                    "&:hover": { background: "linear-gradient(90deg, #011f3d, #023861)", boxShadow: "0 6px 18px rgba(2,56,97,0.45)" },
                  }}
                >
                  {resetPasswordMutation.isPending ? "Updating…" : "Change Password"}
                </Button>

                <Box textAlign="center">
                  <Link to="/forgot" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "4px", color: "#023861", fontSize: "0.82rem", fontWeight: 600 }}>
                    <ArrowBackIcon sx={{ fontSize: "0.9rem" }} />
                    Back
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

export default Reset;
