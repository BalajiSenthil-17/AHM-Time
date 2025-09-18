import React, { useContext } from "react";
import {
  Box,
  TextField,
  Typography,
  Paper,
  Stack,
  MenuItem,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import { ApiContext } from "../contexts/ApiContext";

const departments = ["HR", "Finance", "IT", "Operations", "Sales"];
const costCentres = ["1001", "1002", "1003", "1004"];

const EmployeeDetails = () => {
  const { employeeForm, handleEmployeeChange, handleRequestTypeChange } = useContext(ApiContext);

  return (
    <Box sx={{ width: "100%", mb: 3 }}>
      <Paper
        elevation={3}
        sx={{
          bgcolor: "rgb(48,107,8)",
          borderRadius: 3,
          px: 3,
          py: 1,
          mb: 3,
          display: "inline-block",
        }}
      >
        <Typography variant="h6" sx={{ color: "#fff", fontWeight: 600 }}>
          Employee details
        </Typography>
      </Paper>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          width: "100%",
        }}
      >
        <Stack direction="row" spacing={2} sx={{ flex: 1 }}>
          <TextField
            label="Request Date"
            type="date"
            name="RequestDate"
            value={employeeForm.RequestDate}
            onChange={handleEmployeeChange}
            InputLabelProps={{ shrink: true }}
            size="small"
            required
          />
          <TextField
            label="Employee Name"
            name="EmployeeName"
            value={employeeForm.EmployeeName}
            onChange={handleEmployeeChange}
            size="small"
            required
          />
          <TextField
            label="Employee PRN"
            name="EmployeePRN"
            value={employeeForm.EmployeePRN}
            onChange={handleEmployeeChange}
            size="small"
            required
          />
          <TextField
            select
            label="Employment Department"
            name="EmploymentDepartment"
            value={employeeForm.EmploymentDepartment}
            onChange={handleEmployeeChange}
            size="small"
            required
            sx={{ minWidth: 150 }}
          >
            {departments.map((dept) => (
              <MenuItem key={dept} value={dept}>
                {dept}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Employment Cost Centre"
            name="EmploymentCostCentre"
            value={employeeForm.EmploymentCostCentre}
            onChange={handleEmployeeChange}
            size="small"
            required
            sx={{ minWidth: 120 }}
          >
            {costCentres.map((cc) => (
              <MenuItem key={cc} value={cc}>
                {cc}
              </MenuItem>
            ))}
          </TextField>
          <FormControl>
            <FormLabel>Request Type</FormLabel>
            <RadioGroup
              row
              name="RequestType"
              value={employeeForm.RequestType}
              onChange={handleRequestTypeChange}
            >
              <FormControlLabel value="Excuse" control={<Radio />} label="Excuse" />
              <FormControlLabel value="Missing In/Out Time" control={<Radio />} label="Missing In/Out Time" />
            </RadioGroup>
          </FormControl>
        </Stack>
      </Box>
    </Box>
  );
};

export default EmployeeDetails;