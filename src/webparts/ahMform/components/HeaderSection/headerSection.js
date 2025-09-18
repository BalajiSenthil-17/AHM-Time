import React from "react";
import { Box, Typography } from "@mui/material";
// import SaudiaWhiteLogo from "../assets/saudiaWhiteLogo.png"; // <-- Use relative path

const HeaderSection = () => (
  <Box
    sx={{
      width: "100%",
      bgcolor: "rgb(48,107,8)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      py: 2,
      mb: 3,
    }}
  >
    <Typography
      variant="h4"
      sx={{
        color: "#fff",
        fontWeight: 700,
        textAlign: "center",
        flex: 1,
      }}
    >
      AHM Time Maintenance
    </Typography>
    <Box
      sx={{
        position: "absolute",
        right: 32,
        top: "50%",
        transform: "translateY(-50%)",
        height: 48,
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* <img src={SaudiaWhiteLogo} alt="Logo" style={{ height: 48 }} /> */}
    </Box>
  </Box>
);

export default HeaderSection;