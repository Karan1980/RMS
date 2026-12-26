import React, { useEffect, useState } from "react";
import {
  Grid,
  Typography,
  TextField,
  Box,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import AccountCircle from "@mui/icons-material/AccountCircle";
import EmailIcon from "@mui/icons-material/Email";
import BadgeIcon from "@mui/icons-material/Badge";
import PageContainer from "../../components/HOC/PageContainer";
import CallIcon from "@mui/icons-material/Call";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { useNavigate, Link } from "react-router-dom";
import { setRegisterDetails } from "../../apis/authSlice";
import { toast } from "react-toastify";
import RoleConfirmation from "../Signup/RoleConfirmation";
import {
  departmentDropdown,
  getPosition,
  organizationDropDown,
  sendOtpRegister,
} from "../../apis/Service";

function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [selectedPhotoName, setSelectedPhotoName] = useState(null);
  const [idCardName, setIdCardName] = useState(null); 
  const [organizations, setOrganizations] = useState([]);
  const [departments, setDepartments] = useState([]);
  const organizationName = useSelector((state) => state.auth.organization);
  const authToken = useSelector((state) => state.auth.authToken);
  const [position, setPosition] = useState([]);
  const [formValues, setFormValues] = useState({
    username: "",
    email: "",
    contactNumber: "",
    employeeID: "",
    organizationName: "",
    department: "",
    position: "",
    roleInRTMS: "",
    idCardPhoto: "", 
    passportPhoto: "", 
  });

  const handleUsernameChange = (e) => {
    const { name, value, files, type } = e.target;

    if (type === "file") {
      setFormValues((prev) => ({
        ...prev,
        [name]: files[0], 
      }));

      if (name === "passportPhoto") {
        setSelectedPhotoName(files[0].name);
      } else if (name === "idCardPhoto") {
        setIdCardName(files[0].name);
      }
    } else {
      setFormValues((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(formValues).forEach(([key, value]) => {
      formData.append(key, value);
    });
    try {
      // const response = await sendOtpRegister(formData);
      const response = { success: true, message: "OTP Sent (Mock)", passportPhoto: "", idCardPhoto: "" };
      if (response?.success) {
        // Store data in Redux Store
        const passportPhotoURL = response?.passportPhoto;
        const idCardPhotoURL = response?.idCardPhoto;
        dispatch(
          setRegisterDetails({
            username: formValues.username,
            email: formValues.email,
            contactNumber: formValues.contactNumber,
            employeeID: formValues.employeeID,
            organizationName: formValues.organizationName,
            department: formValues.department,
            position: formValues.position,
            roleInRTMS: formValues.roleInRTMS,
            passportPhoto: passportPhotoURL || formValues.passportPhoto,
            idCardPhoto: idCardPhotoURL || formValues.idCardPhoto, 
          }),
        );
        toast.success(response.message);
        // console.log("OTP sent, about to navigate...",response?.message);
        navigate("/role-confirmation");
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Signup Failed");
    }
  };

  //
  // Fetch organizations only
  const fetchData = async () => {
    try {
      const orgResponse = await organizationDropDown();
      if (orgResponse.success && Array.isArray(orgResponse.data)) {
        setOrganizations(orgResponse.data);
        const selectedOrgId = formValues.organizationName;
        if (selectedOrgId) {
          fetchDepartmentsForOrg(selectedOrgId);
        }
      } else {
        // toast.error("Invalid organization data format");
      }
    } catch (error) {
      toast.error("Failed to load organizations");
    }
  };

  //show department dropdown on the organization select
  // const fetchDepartmentsForOrg = async (orgId) => {
  //   try {
  //     const formData = { organizationName: orgId };
  //     const depResponse = await departmentDropdown(formData);
  //     if (depResponse.success && Array.isArray(depResponse.data)) {
  //       if (depResponse.data.length === 0) {
  //         toast.info("No departments found for the selected organization");
  //       } else {
  //         // console.log("Departments data:", depResponse.data[0].departments);
  //         setDepartments(depResponse.data[0].departments);
  //       }
  //     } else {
  //       console.error("Expected array but got:", depResponse);
  //       toast.error("Invalid department data format");
  //     }
  //   } catch (error) {
  //     console.error("Error fetching departments:", error);
  //     toast.error("Failed to load departments");
  //   }
  // };

  const fetchDepartmentsForOrg = async (orgId) => {
    try {
      const formData = {
        organizationName: orgId,
      };

      const depResponse = await departmentDropdown(formData);

      console.log("Department API Response:", depResponse);

      if (depResponse?.success && Array.isArray(depResponse?.data)) {
        const departmentData = depResponse?.data?.[0]?.departments || [];

        if (Array.isArray(departmentData)) {
          setDepartments(departmentData);

          if (departmentData.length === 0) {
            toast.info("No departments found for the selected organization");
          }
        } else {
          console.error("Department data is not an array:", departmentData);
          setDepartments([]);
          toast.error("Invalid department data format");
        }
      } else {
        console.error("Invalid department response:", depResponse);
        setDepartments([]);
        toast.error("Invalid department data format");
      }
    } catch (error) {
      console.error("Error fetching departments:", error);
      setDepartments([]);
      toast.error("Failed to load departments");
    }
  };

  // const handleOrganizationChange = (event) => {
  //   const orgId = event.target.value;
  //   setFormValues((prev) => ({
  //     ...prev,
  //     organizationName: orgId,
  //   }));

  //   // Fetch departments for the selected organization
  //   if (orgId) {
  //     fetchDepartmentsForOrg(orgId);
  //   }
  // };

  const handleOrganizationChange = (event) => {
    const orgId = event.target.value;

    setFormValues((prev) => ({
      ...prev,
      organizationName: orgId,
      department: "",
    }));

    // Clear previous departments
    setDepartments([]);

    if (orgId) {
      fetchDepartmentsForOrg(orgId);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // useEffect(() => {
  //   const fetchPositionData = async () => {
  //     try {
  //       const response = await getPosition();  // Your API call
  //       if (Array.isArray(response.data)) {
  //         setPosition(response.data);
  //       } else {
  //         setPosition([]);  // Set to empty array if data is not in array format
  //       }
  //     } catch (error) {
  //       console.error("Error fetching positions:", error);
  //       setPosition([]);  // Handle error by setting to empty array
  //     }
  //   };

  //   fetchPositionData();
  // }, []);

  useEffect(() => {
    const fetchPositionData = async () => {
      try {
        const response = await getPosition();

        console.log("Position API Response:", response);

        // Handle different possible API response structures
        const positionData = response?.data?.data || response?.data || response;

        if (Array.isArray(positionData)) {
          setPosition(positionData);
        } else {
          console.error("Position data is not an array:", positionData);
          setPosition([]);
        }
      } catch (error) {
        console.error("Error fetching positions:", error);
        setPosition([]);
      }
    };

    fetchPositionData();
  }, []);

  return (
    <PageContainer className="bgImg" showheader="true" showfooter="true">
      <Box display="flex" justifyContent={{ xs: "center", md: "flex-start" }} alignItems="center" px={{ xs: 1.5, sm: 4, md: 8, lg: 12 }} sx={{ minHeight: "100%" }}>
        <Card
          sx={{
            width: { xs: "100%", sm: 440, md: 460 },
            background: "linear-gradient(160deg, #ffffff 0%, #eaf4fb 100%)",
            boxShadow: "0 8px 32px rgba(2,56,97,0.18)",
            borderRadius: "16px",
            border: "1px solid rgba(2,56,97,0.1)",
            maxHeight: { xs: "100%", sm: "none" },
            display: "flex",
            flexDirection: "column",
          }}
        >
          <CardContent sx={{
            px: { xs: 2, sm: 4 },
            py: { xs: 1, sm: 1.5 },
            overflowY: { xs: "auto", sm: "visible" },
            flex: 1,
            "&::-webkit-scrollbar": { width: "3px" },
            "&::-webkit-scrollbar-thumb": { bgcolor: "rgba(2,56,97,0.15)", borderRadius: "4px" },
          }}>

            <Box textAlign="center" mb={{ xs: 1, sm: 1.5 }}>
              <Box sx={{ width: { xs: 36, sm: 44 }, height: { xs: 36, sm: 44 }, borderRadius: "50%", background: "linear-gradient(135deg, #023861, #035a96)", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 0.8, boxShadow: "0 4px 14px rgba(2,56,97,0.35)" }}>
                <AccountCircle sx={{ color: "#fff", fontSize: { xs: "1.4rem", sm: "1.8rem" } }} />
              </Box>
              <Typography sx={{ fontSize: { xs: "1.1rem", sm: "1.5rem" }, fontWeight: 700, color: "#023861" }}>
                Registration
              </Typography>
              <Typography sx={{ fontSize: { xs: "0.65rem", sm: "0.78rem" }, color: "#2e7d32", mt: 0.3, letterSpacing: 0.5, textTransform: "uppercase", fontWeight: 500 }}>
                Create a New RTMS Account
              </Typography>
            </Box>
            
            <form onSubmit={handleSubmit}>
              <Box display="flex" flexDirection="column" sx={{ gap: { xs: 0.8, sm: 1 } }}>

                <Box sx={{ display: "flex", alignItems: "flex-end" }}>
                  <AccountCircle sx={{ color: "#023861", mr: 1, mb: 0.5, fontSize: { xs: "1rem", sm: "1.5rem" } }} />
                  <TextField label="Username" variant="standard" name="username" value={formValues.username} onChange={handleUsernameChange}   fullWidth inputProps={{ style: { fontSize: "0.8rem" } }} InputLabelProps={{ style: { fontSize: "0.8rem" } }} />
                </Box>

                <Box sx={{ display: "flex", alignItems: "flex-end" }}>
                  <EmailIcon sx={{ color: "#023861", mr: 1, mb: 0.5, fontSize: { xs: "1rem", sm: "1.5rem" } }} />
                  <TextField label="Email" variant="standard" name="email" value={formValues.email} onChange={handleUsernameChange}   fullWidth inputProps={{ style: { fontSize: "0.8rem" } }} InputLabelProps={{ style: { fontSize: "0.8rem" } }} />
                </Box>

                <Box sx={{ display: "flex", alignItems: "flex-end" }}>
                  <CallIcon sx={{ color: "#023861", mr: 1, mb: 0.5, fontSize: { xs: "1rem", sm: "1.5rem" } }} />
                  <TextField fullWidth label="Mobile" name="contactNumber" variant="standard" value={formValues.contactNumber}   placeholder="+91" inputProps={{ style: { fontSize: "0.8rem" } }} InputLabelProps={{ style: { fontSize: "0.8rem" } }}
                    onChange={(e) => {
                      const value = e.target.value;
                      setFormValues((prev) => ({ ...prev, contactNumber: value.startsWith("+91") ? value : `+91${value}` }));
                    }}
                  />
                </Box>

                <Box sx={{ display: "flex", alignItems: "flex-end" }}>
                  <BadgeIcon sx={{ color: "#023861", mr: 1, mb: 0.5, fontSize: { xs: "1rem", sm: "1.5rem" } }} />
                  <TextField label="Employee ID" name="employeeID" variant="standard" value={formValues.employeeID} onChange={handleUsernameChange}   fullWidth inputProps={{ style: { fontSize: "0.8rem" } }} InputLabelProps={{ style: { fontSize: "0.8rem" } }} />
                </Box>

                <FormControl fullWidth variant="standard">
                  <InputLabel sx={{ fontSize: "0.8rem" }}>Unit Name</InputLabel>
                  <Select name="organizationName"   value={formValues.organizationName} onChange={handleOrganizationChange} sx={{ fontSize: "0.8rem" }}>
                    {Array.isArray(organizations) && organizations.length > 0
                      ? organizations.map((org) => <MenuItem key={org._id} value={org.organizationName} sx={{ fontSize: "0.8rem" }}>{org.organizationName}</MenuItem>)
                      : <MenuItem value="" sx={{ fontSize: "0.8rem" }}>No organizations available</MenuItem>}
                  </Select>
                </FormControl>

                <FormControl fullWidth variant="standard">
                  <InputLabel sx={{ fontSize: "0.8rem" }}>Role in Company</InputLabel>
                  <Select   name="roleInRTMS" value={formValues.roleInRTMS} onChange={handleUsernameChange} sx={{ fontSize: "0.8rem" }}>
                    <MenuItem value="manager" sx={{ fontSize: "0.8rem" }}>Manager</MenuItem>
                    <MenuItem value="employee" sx={{ fontSize: "0.8rem" }}>Employee</MenuItem>
                  </Select>
                </FormControl>
                

                <FormControl fullWidth variant="standard">
                  <InputLabel sx={{ fontSize: "0.8rem" }}>Department</InputLabel>
                  <Select   name="department" value={formValues.department} sx={{ fontSize: "0.8rem" }}
                    onChange={(e) => setFormValues((prev) => ({ ...prev, department: e.target.value }))}>
                    {Array.isArray(departments) && departments.length > 0
                      ? departments.map((dept, index) => {
                          const name = typeof dept === "string" ? dept : dept?.departmentName || "";
                          return <MenuItem key={dept?._id || index} value={name} sx={{ fontSize: "0.8rem" }}>{name}</MenuItem>;
                        })
                      : <MenuItem value="" disabled sx={{ fontSize: "0.8rem" }}>No departments available</MenuItem>}
                  </Select>
                </FormControl>

                <FormControl fullWidth variant="standard">
                  <InputLabel sx={{ fontSize: "0.8rem" }}>Position</InputLabel>
                  <Select   name="position" value={formValues.position} sx={{ fontSize: "0.8rem" }}
                    onChange={(e) => setFormValues((prev) => ({ ...prev, position: e.target.value }))}>
                    {Array.isArray(position) && position.length > 0
                      ? position.map((item, index) => {
                          const name = typeof item === "string" ? item : item?.positionName || item?.name || item?.position || "";
                          return <MenuItem key={item?._id || index} value={name} sx={{ fontSize: "0.8rem" }}>{name}</MenuItem>;
                        })
                      : <MenuItem value="" disabled sx={{ fontSize: "0.8rem" }}>No positions available</MenuItem>}
                  </Select>
                </FormControl>

                <Button variant="outlined" component="label" fullWidth startIcon={<CameraAltIcon sx={{ fontSize: "0.9rem" }} />}
                  sx={{ borderColor: "#023861", color: "#023861", textTransform: "none", justifyContent: "flex-start", px: 1.5, fontSize: { xs: "0.7rem", sm: "0.82rem" }, py: { xs: 0.4, sm: 0.8 }, "&:hover": { borderColor: "#035a96", bgcolor: "rgba(2,56,97,0.05)" } }}
                >
                  {selectedPhotoName || "Upload Passport Photo"}
                  <input   type="file" accept="image/*" name="passportPhoto" onChange={handleUsernameChange} hidden />
                </Button>

                <Button variant="outlined" component="label" fullWidth startIcon={<CameraAltIcon sx={{ fontSize: "0.9rem" }} />}
                  sx={{ borderColor: "#023861", color: "#023861", textTransform: "none", justifyContent: "flex-start", px: 1.5, fontSize: { xs: "0.7rem", sm: "0.82rem" }, py: { xs: 0.4, sm: 0.8 }, "&:hover": { borderColor: "#035a96", bgcolor: "rgba(2,56,97,0.05)" } }}
                >
                  {idCardName || "Upload ID Card Photo"}
                  <input   type="file" accept="image/*" name="idCardPhoto" onChange={handleUsernameChange} hidden />
                </Button>

                <Box sx={{ gridColumn: "1 / -1" }}>
                  <Button variant="contained" fullWidth type="submit"
                    sx={{
                      py: { xs: 0.7, sm: 0.9 },
                      background: "linear-gradient(90deg, #023861, #035a96)",
                      borderRadius: "8px", fontWeight: 700, letterSpacing: 1, fontSize: { xs: "0.82rem", sm: "0.95rem" },
                      boxShadow: "0 4px 14px rgba(2,56,97,0.35)",
                      "&:hover": { background: "linear-gradient(90deg, #011f3d, #023861)", boxShadow: "0 6px 18px rgba(2,56,97,0.45)" },
                    }}
                  >
                    Next
                  </Button>
                </Box>

                <Box textAlign="center" sx={{ gridColumn: "1 / -1" }}>
                  <Typography sx={{ fontSize: { xs: "0.7rem", sm: "0.82rem" }, color: "#555" }}>
                    Already have an account?{" "}
                    <Link to="/" style={{ textDecoration: "none", color: "#023861", fontWeight: 600 }}>Login</Link>
                  </Typography>
                  <Typography sx={{ fontSize: { xs: "0.7rem", sm: "0.82rem" }, color: "#555", mt: 0.3 }}>
                    Already registered?{" "}
                    <Link to="/Popup" style={{ textDecoration: "none", color: "#023861", fontWeight: 600 }}>Check Status</Link>
                  </Typography>
                </Box>

              </Box>
            </form>
          </CardContent>
        </Card>
      </Box>
    </PageContainer>
  );
}

export default Signup;
