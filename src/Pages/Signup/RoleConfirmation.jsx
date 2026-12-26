import React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Divider,
} from "@mui/material";

import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import PageContainer from "../../components/HOC/PageContainer";
import { useNavigate } from "react-router-dom";

function RoleConfirmation() {
  const navigate = useNavigate();
  const currentRole = "Employee";
  const handleConfirmRole = () => {
    console.log("Role confirmed:", currentRole);
  };
  const handleChangeRole = () => {
    console.log("Change Role clicked");
  };

  return (
    <PageContainer className="bgImg" showheader="true" showfooter="true">
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        px={{ xs: 1.5, sm: 4, md: 8, lg: 12 }}
        sx={{ minHeight: "100%", py: { xs: 2, sm: 3 } }}
      >
        <Card
          sx={{
            width: { xs: "100%", sm: 440, md: 460 },
            background: "linear-gradient(160deg, #ffffff 0%, #eaf4fb 100%)",
            boxShadow: "0 8px 32px rgba(2,56,97,0.18)",
            borderRadius: "16px",
            border: "1px solid rgba(2,56,97,0.1)",
          }}
        >
          <CardContent sx={{ px: { xs: 2, sm: 4 }, py: { xs: 2, sm: 3 } }}>
            <Box textAlign="center" mb={{ xs: 2, sm: 2.5 }}>
              <Box
                sx={{
                  width: { xs: 52, sm: 60 },
                  height: { xs: 52, sm: 60 },

                  borderRadius: "50%",

                  background: "linear-gradient(135deg, #023861, #035a96)",

                  display: "flex",

                  justifyContent: "center",

                  alignItems: "center",

                  mx: "auto",
                  mb: 1,

                  boxShadow: "0 4px 14px rgba(2,56,97,0.35)",
                }}
              >
                <SecurityRoundedIcon
                  sx={{
                    color: "#fff",
                    fontSize: {
                      xs: "1.8rem",
                      sm: "2.1rem",
                    },
                  }}
                />
              </Box>

              <Typography
                sx={{
                  fontSize: {
                    xs: "1.15rem",
                    sm: "1.5rem",
                  },

                  fontWeight: 700,

                  color: "#023861",
                }}
              >
                Account Role Confirmation
              </Typography>

              <Typography
                sx={{
                  fontSize: {
                    xs: "0.68rem",
                    sm: "0.78rem",
                  },

                  color: "#2e7d32",

                  mt: 0.4,

                  letterSpacing: 0.5,

                  textTransform: "uppercase",

                  fontWeight: 500,
                }}
              >
                Security Verification
              </Typography>
            </Box>

            {/* ================= CURRENT ROLE ================= */}

            <Box
              sx={{
                p: { xs: 1.5, sm: 2 },

                borderRadius: "10px",

                background: "rgba(2,56,97,0.045)",

                border: "1px solid rgba(2,56,97,0.08)",

                mb: 2,
              }}
            >
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                gap={1}
                mb={0.7}
              >
                <AccountCircleIcon
                  sx={{
                    color: "#023861",
                    fontSize: "1.5rem",
                  }}
                />

                <Typography
                  sx={{
                    fontSize: {
                      xs: "0.82rem",
                      sm: "0.92rem",
                    },

                    fontWeight: 600,

                    color: "#023861",
                  }}
                >
                  Current Selected Role
                </Typography>
              </Box>

              <Typography
                textAlign="center"
                sx={{
                  fontSize: {
                    xs: "1.15rem",
                    sm: "1.35rem",
                  },

                  fontWeight: 700,

                  color: "#035a96",
                }}
              >
                {currentRole}
              </Typography>
            </Box>

            {/* ================= IMPORTANT WARNING ================= */}

            <Box
              sx={{
                display: "flex",

                gap: 1.2,

                p: {
                  xs: 1.5,
                  sm: 1.8,
                },

                borderRadius: "10px",

                backgroundColor: "#fff8e1",

                border: "1px solid #ffe082",

                mb: 2,
              }}
            >
              <WarningAmberRoundedIcon
                sx={{
                  color: "#ed6c02",

                  fontSize: "1.6rem",

                  mt: 0.1,
                }}
              />

              <Box>
                <Typography
                  sx={{
                    fontSize: {
                      xs: "0.78rem",
                      sm: "0.86rem",
                    },

                    fontWeight: 700,

                    color: "#8a4b00",

                    mb: 0.4,
                  }}
                >
                  Important
                </Typography>

                <Typography
                  sx={{
                    fontSize: {
                      xs: "0.72rem",
                      sm: "0.79rem",
                    },

                    color: "#6d4c41",

                    lineHeight: 1.5,
                  }}
                >
                  Your selected role controls the permissions and access
                  available in RTMS. Please verify your role before continuing.
                </Typography>
              </Box>
            </Box>

            {/* ================= DESCRIPTION ================= */}

            <Typography
              textAlign="center"
              sx={{
                fontSize: {
                  xs: "0.74rem",
                  sm: "0.82rem",
                },

                color: "#555",

                mb: 2,

                lineHeight: 1.55,
              }}
            >
              If you want to use a different role, choose{" "}
              <strong>Change Role</strong>. Role changes may require additional
              verification.
            </Typography>

            {/* ================= CONFIRM BUTTON ================= */}

            <Button
              variant="contained"
              fullWidth
              onClick={handleConfirmRole}
              sx={{
                py: {
                  xs: 0.8,
                  sm: 0.95,
                },

                mb: 1.2,

                background: "linear-gradient(90deg, #023861, #035a96)",

                borderRadius: "8px",

                fontWeight: 700,

                letterSpacing: 0.5,

                fontSize: {
                  xs: "0.82rem",
                  sm: "0.92rem",
                },

                boxShadow: "0 4px 14px rgba(2,56,97,0.35)",

                "&:hover": {
                  background: "linear-gradient(90deg, #011f3d, #023861)",

                  boxShadow: "0 6px 18px rgba(2,56,97,0.45)",
                },
              }}
            >
              Confirm {currentRole}
            </Button>

            {/* ================= CHANGE ROLE BUTTON ================= */}

            <Button
              variant="outlined"
              fullWidth
              startIcon={<SwapHorizRoundedIcon />}
              onClick={handleChangeRole}
              sx={{
                py: {
                  xs: 0.75,
                  sm: 0.9,
                },

                borderColor: "#023861",

                color: "#023861",

                borderRadius: "8px",

                fontWeight: 600,

                fontSize: {
                  xs: "0.78rem",
                  sm: "0.88rem",
                },

                textTransform: "none",

                "&:hover": {
                  borderColor: "#035a96",
                  bgcolor: "rgba(2,56,97,0.05)",
                },
              }}
            >
              Change Role
            </Button>

            <Divider
              sx={{
                my: 2,
              }}
            />

            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              gap={0.8}
            >
              <SecurityRoundedIcon
                sx={{
                  color: "#023861",
                  fontSize: "1.1rem",
                }}
              />

              <Typography
                textAlign="center"
                sx={{
                  fontSize: {
                    xs: "0.68rem",
                    sm: "0.76rem",
                  },

                  color: "#777",

                  lineHeight: 1.5,
                }}
              >
                Your account security is important.
                <br />
                Role changes are subject to RTMS security policies.
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </PageContainer>
  );
}

export default RoleConfirmation;

// import React, { useState } from "react";

// import {
//   Box,
//   Card,
//   CardContent,
//   Typography,
//   Button,
//   Divider,
// } from "@mui/material";

// import AccountCircleIcon from "@mui/icons-material/AccountCircle";
// import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
// import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
// import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
// import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";

// import PageContainer from "../../components/HOC/PageContainer";
// import { useNavigate } from "react-router-dom";

// function RoleConfirmation() {
//   const navigate = useNavigate();

//   const currentRole = "Employee";

//   // Controls which UI is displayed
//   const [showCriticalAction, setShowCriticalAction] = useState(false);

//   // ================= CONFIRM EMPLOYEE =================
//   const handleConfirmRole = () => {
//     setShowCriticalAction(true);
//   };

//   // ================= CHANGE ROLE =================
//   const handleChangeRole = () => {
//     console.log("Change Role clicked");
//   };

//   // ================= BACK =================
//   const handleBack = () => {
//     setShowCriticalAction(false);
//   };

//   // ================= CONTINUE ROLE CHANGE =================
//   const handleContinueRoleChange = () => {
//     console.log("Continue to Role Change clicked");

//     // Yahan aap apna next route laga sakte ho
//     // navigate("/change-role");
//   };

//   // =========================================================
//   //                 CRITICAL ACTION SCREEN
//   // =========================================================
//   if (showCriticalAction) {
//     return (
//       <PageContainer
//         className="bgImg"
//         showheader="true"
//         showfooter="true"
//       >
//         <Box
//           display="flex"
//           justifyContent="center"
//           alignItems="center"
//           px={{ xs: 1.5, sm: 4, md: 8, lg: 12 }}
//           sx={{
//             minHeight: "100%",
//             py: { xs: 2, sm: 3 },
//           }}
//         >
//           <Card
//             sx={{
//               width: { xs: "100%", sm: 440, md: 460 },
//               background:
//                 "linear-gradient(160deg, #ffffff 0%, #f8fbff 100%)",
//               boxShadow: "0 8px 32px rgba(2,56,97,0.18)",
//               borderRadius: "16px",
//               border: "1px solid rgba(2,56,97,0.1)",
//             }}
//           >
//             <CardContent
//               sx={{
//                 px: { xs: 2, sm: 3.2 },
//                 py: { xs: 2, sm: 2.5 },
//               }}
//             >
//               {/* ================= BACK ================= */}
//               <Button
//                 onClick={handleBack}
//                 startIcon={
//                   <ArrowBackRoundedIcon
//                     sx={{
//                       fontSize: "1.35rem !important",
//                     }}
//                   />
//                 }
//                 sx={{
//                   color: "#023861",
//                   textTransform: "none",
//                   fontWeight: 600,
//                   fontSize: {
//                     xs: "0.82rem",
//                     sm: "0.92rem",
//                   },
//                   minWidth: "auto",
//                   p: 0,
//                   mb: 1.5,
//                   "&:hover": {
//                     background: "transparent",
//                     color: "#035a96",
//                   },
//                 }}
//               >
//                 Back
//               </Button>

//               {/* ================= TOP ICON ================= */}
//               <Box
//                 textAlign="center"
//                 sx={{
//                   mb: { xs: 2, sm: 2.3 },
//                 }}
//               >
//                 <Box
//                   sx={{
//                     width: { xs: 70, sm: 78 },
//                     height: { xs: 70, sm: 78 },
//                     borderRadius: "50%",
//                     background: "#f1f5ff",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     mx: "auto",
//                     mb: 1,
//                     border: "7px solid #edf1fb",
//                   }}
//                 >
//                   <Box
//                     sx={{
//                       width: { xs: 54, sm: 60 },
//                       height: { xs: 54, sm: 60 },
//                       borderRadius: "50%",
//                       background:
//                         "linear-gradient(135deg, #283b9b, #023861)",
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                     }}
//                   >
//                     <WarningAmberRoundedIcon
//                       sx={{
//                         color: "#fff",
//                         fontSize: {
//                           xs: "2rem",
//                           sm: "2.2rem",
//                         },
//                       }}
//                     />
//                   </Box>
//                 </Box>

//                 <Typography
//                   sx={{
//                     fontSize: {
//                       xs: "1.2rem",
//                       sm: "1.45rem",
//                     },
//                     fontWeight: 700,
//                     color: "#023861",
//                     lineHeight: 1.2,
//                   }}
//                 >
//                   Account Role Confirmation
//                 </Typography>

//                 <Typography
//                   sx={{
//                     fontSize: {
//                       xs: "0.68rem",
//                       sm: "0.76rem",
//                     },
//                     color: "#16845c",
//                     mt: 0.5,
//                     letterSpacing: 0.5,
//                     textTransform: "uppercase",
//                     fontWeight: 700,
//                   }}
//                 >
//                   Security Verification
//                 </Typography>
//               </Box>

//               {/* ================= CRITICAL ACTION ================= */}
//               <Box
//                 sx={{
//                   position: "relative",
//                   p: {
//                     xs: 2,
//                     sm: 2.2,
//                   },
//                   borderRadius: "10px",
//                   background:
//                     "linear-gradient(135deg, #fff7f7 0%, #fff0f0 100%)",
//                   border: "1px solid #ff7777",
//                   mb: 2.8,
//                 }}
//               >
//                 {/* Heading */}
//                 <Box
//                   display="flex"
//                   alignItems="center"
//                   justifyContent="center"
//                   gap={1.5}
//                   mb={1.8}
//                 >
//                   <Box
//                     sx={{
//                       width: 32,
//                       height: "1px",
//                       backgroundColor: "#ef9a9a",
//                     }}
//                   />

//                   <Typography
//                     sx={{
//                       color: "#d71920",
//                       fontSize: {
//                         xs: "1rem",
//                         sm: "1.08rem",
//                       },
//                       fontWeight: 700,
//                     }}
//                   >
//                     Critical Action
//                   </Typography>

//                   <Box
//                     sx={{
//                       width: 32,
//                       height: "1px",
//                       backgroundColor: "#ef9a9a",
//                     }}
//                   />
//                 </Box>

//                 {/* Warning Content */}
//                 <Box
//                   display="flex"
//                   alignItems="center"
//                   gap={1.5}
//                 >
//                   <Box
//                     sx={{
//                       minWidth: {
//                         xs: 58,
//                         sm: 64,
//                       },
//                       width: {
//                         xs: 58,
//                         sm: 64,
//                       },
//                       height: {
//                         xs: 58,
//                         sm: 64,
//                       },
//                       borderRadius: "50%",
//                       background:
//                         "linear-gradient(135deg, #ff3b3b, #d71920)",
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       boxShadow:
//                         "0 5px 14px rgba(215,25,32,0.25)",
//                       border: "7px solid #ffe1e1",
//                     }}
//                   >
//                     <WarningAmberRoundedIcon
//                       sx={{
//                         color: "#fff",
//                         fontSize: {
//                           xs: "1.9rem",
//                           sm: "2.1rem",
//                         },
//                       }}
//                     />
//                   </Box>

//                   <Typography
//                     sx={{
//                       fontSize: {
//                         xs: "0.72rem",
//                         sm: "0.82rem",
//                       },
//                       color: "#222",
//                       lineHeight: 1.55,
//                     }}
//                   >
//                     Changing your RTMS role may change your
//                     permissions, access level and available features.
//                     This action may require additional verification
//                     or administrator approval.
//                   </Typography>
//                 </Box>
//               </Box>

//               {/* ================= QUESTION ================= */}
//               <Typography
//                 textAlign="center"
//                 sx={{
//                   fontSize: {
//                     xs: "0.78rem",
//                     sm: "0.88rem",
//                   },
//                   color: "#333",
//                   lineHeight: 1.55,
//                   mb: 3.2,
//                 }}
//               >
//                 Are you sure you want to continue
//                 <br />
//                 with role change?
//               </Typography>

//               {/* ================= CONTINUE ================= */}
//               <Button
//                 variant="contained"
//                 fullWidth
//                 onClick={handleContinueRoleChange}
//                 startIcon={
//                   <SecurityRoundedIcon
//                     sx={{
//                       fontSize: "1.35rem !important",
//                     }}
//                   />
//                 }
//                 sx={{
//                   py: {
//                     xs: 0.85,
//                     sm: 1,
//                   },
//                   mb: 1.3,
//                   background:
//                     "linear-gradient(90deg, #ed1717, #ff3d3d)",
//                   borderRadius: "8px",
//                   fontWeight: 700,
//                   letterSpacing: 0.2,
//                   fontSize: {
//                     xs: "0.82rem",
//                     sm: "0.92rem",
//                   },
//                   textTransform: "none",
//                   boxShadow:
//                     "0 4px 14px rgba(237,23,23,0.3)",
//                   "&:hover": {
//                     background:
//                       "linear-gradient(90deg, #c90000, #ed1717)",
//                     boxShadow:
//                       "0 6px 18px rgba(237,23,23,0.4)",
//                   },
//                 }}
//               >
//                 Continue to Role Change
//               </Button>

//               {/* ================= KEEP CURRENT ROLE ================= */}
//               <Button
//                 variant="outlined"
//                 fullWidth
//                 onClick={handleBack}
//                 startIcon={
//                   <ArrowBackRoundedIcon
//                     sx={{
//                       fontSize: "1.4rem !important",
//                     }}
//                   />
//                 }
//                 sx={{
//                   py: {
//                     xs: 0.8,
//                     sm: 0.9,
//                   },
//                   borderColor: "#0b4ba1",
//                   color: "#023861",
//                   borderRadius: "8px",
//                   fontWeight: 700,
//                   fontSize: {
//                     xs: "0.82rem",
//                     sm: "0.92rem",
//                   },
//                   textTransform: "none",
//                   "&:hover": {
//                     borderColor: "#023861",
//                     bgcolor: "rgba(2,56,97,0.04)",
//                   },
//                 }}
//               >
//                 Keep Current Role
//               </Button>

//               <Divider
//                 sx={{
//                   my: 2,
//                 }}
//               />

//               {/* ================= SECURITY FOOTER ================= */}
//               <Box
//                 display="flex"
//                 justifyContent="center"
//                 alignItems="center"
//                 gap={0.8}
//               >
//                 <SecurityRoundedIcon
//                   sx={{
//                     color: "#0b4ba1",
//                     fontSize: "1.15rem",
//                   }}
//                 />

//                 <Typography
//                   textAlign="left"
//                   sx={{
//                     fontSize: {
//                       xs: "0.66rem",
//                       sm: "0.74rem",
//                     },
//                     color: "#666",
//                     lineHeight: 1.5,
//                   }}
//                 >
//                   Your account security is important.
//                   <br />
//                   Role changes are subject to RTMS security policies.
//                 </Typography>
//               </Box>
//             </CardContent>
//           </Card>
//         </Box>
//       </PageContainer>
//     );
//   }

//   // =========================================================
//   //                 ORIGINAL ROLE SCREEN
//   // =========================================================
//   return (
//     <PageContainer
//       className="bgImg"
//       showheader="true"
//       showfooter="true"
//     >
//       <Box
//         display="flex"
//         justifyContent="center"
//         alignItems="center"
//         px={{ xs: 1.5, sm: 4, md: 8, lg: 12 }}
//         sx={{
//           minHeight: "100%",
//           py: { xs: 2, sm: 3 },
//         }}
//       >
//         <Card
//           sx={{
//             width: { xs: "100%", sm: 440, md: 460 },
//             background:
//               "linear-gradient(160deg, #ffffff 0%, #eaf4fb 100%)",
//             boxShadow: "0 8px 32px rgba(2,56,97,0.18)",
//             borderRadius: "16px",
//             border: "1px solid rgba(2,56,97,0.1)",
//           }}
//         >
//           <CardContent
//             sx={{
//               px: { xs: 2, sm: 4 },
//               py: { xs: 2, sm: 3 },
//             }}
//           >
//             {/* ================= HEADER ================= */}
//             <Box
//               textAlign="center"
//               mb={{ xs: 2, sm: 2.5 }}
//             >
//               <Box
//                 sx={{
//                   width: { xs: 52, sm: 60 },
//                   height: { xs: 52, sm: 60 },
//                   borderRadius: "50%",
//                   background:
//                     "linear-gradient(135deg, #023861, #035a96)",
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   mx: "auto",
//                   mb: 1,
//                   boxShadow:
//                     "0 4px 14px rgba(2,56,97,0.35)",
//                 }}
//               >
//                 <SecurityRoundedIcon
//                   sx={{
//                     color: "#fff",
//                     fontSize: {
//                       xs: "1.8rem",
//                       sm: "2.1rem",
//                     },
//                   }}
//                 />
//               </Box>

//               <Typography
//                 sx={{
//                   fontSize: {
//                     xs: "1.15rem",
//                     sm: "1.5rem",
//                   },
//                   fontWeight: 700,
//                   color: "#023861",
//                 }}
//               >
//                 Account Role Confirmation
//               </Typography>

//               <Typography
//                 sx={{
//                   fontSize: {
//                     xs: "0.68rem",
//                     sm: "0.78rem",
//                   },
//                   color: "#2e7d32",
//                   mt: 0.4,
//                   letterSpacing: 0.5,
//                   textTransform: "uppercase",
//                   fontWeight: 500,
//                 }}
//               >
//                 Security Verification
//               </Typography>
//             </Box>

//             {/* ================= CURRENT ROLE ================= */}
//             <Box
//               sx={{
//                 p: { xs: 1.5, sm: 2 },
//                 borderRadius: "10px",
//                 background: "rgba(2,56,97,0.045)",
//                 border:
//                   "1px solid rgba(2,56,97,0.08)",
//                 mb: 2,
//               }}
//             >
//               <Box
//                 display="flex"
//                 alignItems="center"
//                 justifyContent="center"
//                 gap={1}
//                 mb={0.7}
//               >
//                 <AccountCircleIcon
//                   sx={{
//                     color: "#023861",
//                     fontSize: "1.5rem",
//                   }}
//                 />

//                 <Typography
//                   sx={{
//                     fontSize: {
//                       xs: "0.82rem",
//                       sm: "0.92rem",
//                     },
//                     fontWeight: 600,
//                     color: "#023861",
//                   }}
//                 >
//                   Current Selected Role
//                 </Typography>
//               </Box>

//               <Typography
//                 textAlign="center"
//                 sx={{
//                   fontSize: {
//                     xs: "1.15rem",
//                     sm: "1.35rem",
//                   },
//                   fontWeight: 700,
//                   color: "#035a96",
//                 }}
//               >
//                 {currentRole}
//               </Typography>
//             </Box>

//             {/* ================= IMPORTANT WARNING ================= */}
//             <Box
//               sx={{
//                 display: "flex",
//                 gap: 1.2,
//                 p: {
//                   xs: 1.5,
//                   sm: 1.8,
//                 },
//                 borderRadius: "10px",
//                 backgroundColor: "#fff8e1",
//                 border: "1px solid #ffe082",
//                 mb: 2,
//               }}
//             >
//               <WarningAmberRoundedIcon
//                 sx={{
//                   color: "#ed6c02",
//                   fontSize: "1.6rem",
//                   mt: 0.1,
//                 }}
//               />

//               <Box>
//                 <Typography
//                   sx={{
//                     fontSize: {
//                       xs: "0.78rem",
//                       sm: "0.86rem",
//                     },
//                     fontWeight: 700,
//                     color: "#8a4b00",
//                     mb: 0.4,
//                   }}
//                 >
//                   Important
//                 </Typography>

//                 <Typography
//                   sx={{
//                     fontSize: {
//                       xs: "0.72rem",
//                       sm: "0.79rem",
//                     },
//                     color: "#6d4c41",
//                     lineHeight: 1.5,
//                   }}
//                 >
//                   Your selected role controls the permissions
//                   and access available in RTMS. Please verify
//                   your role before continuing.
//                 </Typography>
//               </Box>
//             </Box>

//             {/* ================= DESCRIPTION ================= */}
//             <Typography
//               textAlign="center"
//               sx={{
//                 fontSize: {
//                   xs: "0.74rem",
//                   sm: "0.82rem",
//                 },
//                 color: "#555",
//                 mb: 2,
//                 lineHeight: 1.55,
//               }}
//             >
//               If you want to use a different role, choose{" "}
//               <strong>Change Role</strong>. Role changes may
//               require additional verification.
//             </Typography>

//             {/* ================= CONFIRM BUTTON ================= */}
//             <Button
//               variant="contained"
//               fullWidth
//               onClick={handleConfirmRole}
//               sx={{
//                 py: {
//                   xs: 0.8,
//                   sm: 0.95,
//                 },
//                 mb: 1.2,
//                 background:
//                   "linear-gradient(90deg, #023861, #035a96)",
//                 borderRadius: "8px",
//                 fontWeight: 700,
//                 letterSpacing: 0.5,
//                 fontSize: {
//                   xs: "0.82rem",
//                   sm: "0.92rem",
//                 },
//                 boxShadow:
//                   "0 4px 14px rgba(2,56,97,0.35)",
//                 "&:hover": {
//                   background:
//                     "linear-gradient(90deg, #011f3d, #023861)",
//                   boxShadow:
//                     "0 6px 18px rgba(2,56,97,0.45)",
//                 },
//               }}
//             >
//               Confirm {currentRole}
//             </Button>

//             {/* ================= CHANGE ROLE BUTTON ================= */}
//             <Button
//               variant="outlined"
//               fullWidth
//               startIcon={<SwapHorizRoundedIcon />}
//               onClick={handleChangeRole}
//               sx={{
//                 py: {
//                   xs: 0.75,
//                   sm: 0.9,
//                 },
//                 borderColor: "#023861",
//                 color: "#023861",
//                 borderRadius: "8px",
//                 fontWeight: 600,
//                 fontSize: {
//                   xs: "0.78rem",
//                   sm: "0.88rem",
//                 },
//                 textTransform: "none",
//                 "&:hover": {
//                   borderColor: "#035a96",
//                   bgcolor: "rgba(2,56,97,0.05)",
//                 },
//               }}
//             >
//               Change Role
//             </Button>

//             <Divider
//               sx={{
//                 my: 2,
//               }}
//             />

//             {/* ================= SECURITY FOOTER ================= */}
//             <Box
//               display="flex"
//               justifyContent="center"
//               alignItems="center"
//               gap={0.8}
//             >
//               <SecurityRoundedIcon
//                 sx={{
//                   color: "#023861",
//                   fontSize: "1.1rem",
//                 }}
//               />

//               <Typography
//                 textAlign="center"
//                 sx={{
//                   fontSize: {
//                     xs: "0.68rem",
//                     sm: "0.76rem",
//                   },
//                   color: "#777",
//                   lineHeight: 1.5,
//                 }}
//               >
//                 Your account security is important.
//                 <br />
//                 Role changes are subject to RTMS security
//                 policies.
//               </Typography>
//             </Box>
//           </CardContent>
//         </Card>
//       </Box>
//     </PageContainer>
//   );
// }

// export default RoleConfirmation;
