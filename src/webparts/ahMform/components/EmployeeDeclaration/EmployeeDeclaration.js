import React from "react";
import { FormControlLabel, Checkbox, Box, Typography } from "@mui/material";

const EmployeeDeclaration = ({ checked, onChange }) => (
  <Box sx={{ my: 2, width: "100%", display: "flex", justifyContent: "center" }}>
    <FormControlLabel
      control={<Checkbox checked={checked} onChange={onChange} />}
      label={
        <Typography>
          I hereby declare that the fingerprint time requested for correction reflects the actual (Check-in / Check-out) time
        </Typography>
      }
    />
  </Box>
);

export default EmployeeDeclaration;