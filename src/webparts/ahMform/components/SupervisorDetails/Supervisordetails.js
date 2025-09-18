import React, { useContext, useEffect, useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Stack,
  Autocomplete,
  CircularProgress
} from "@mui/material";
import { ApiContext } from "../contexts/ApiContext";
import { sp } from "@pnp/sp/presets/all";

const SupervisorDetails = () => {
  const { supervisorDetails, handleSupervisorDetailsChange } = useContext(ApiContext);

  const [supervisor, setSupervisor] = useState(supervisorDetails.supervisor);
  const [supervisorPRN, setSupervisorPRN] = useState(supervisorDetails.supervisorPRN);
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSupervisors = async () => {
      setLoading(true);
      try {
        const users = await sp.web.siteUsers
          .filter("PrincipalType eq 1 and Email ne null")
          .select("Id,Title,Email,LoginName")
          .get();
        setOptions(users);
      } catch (e) {
        setOptions([]);
      }
      setLoading(false);
    };
    fetchSupervisors();
  }, []);

  useEffect(() => {
    handleSupervisorDetailsChange({ supervisor, supervisorPRN });
    // eslint-disable-next-line
  }, [supervisor, supervisorPRN]);

  const handleSupervisorChange = (event, value) => {
    setSupervisor(value);
    setSupervisorPRN(value ? value.LoginName : "");
  };

  return (
    <Box sx={{ p: 3, bgcolor: "#f5f5f5", borderRadius: 2, mb: 3 }}>
      <Paper
        elevation={3}
        sx={{
          bgcolor: "rgb(48,107,8)",
          borderRadius: 3,
          px: 3,
          py: 1,
          mb: 3,
          display: "inline-block"
        }}
      >
        <Typography variant="h6" sx={{ color: "#fff", fontWeight: 600 }}>
          Supervisor details
        </Typography>
      </Paper>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2
        }}
        autoComplete="off"
      >
        <Stack direction="row" spacing={2} sx={{ flex: 1 }}>
          <Autocomplete
            options={options}
            getOptionLabel={(option) => option.Title || ""}
            value={supervisor}
            onChange={handleSupervisorChange}
            loading={loading}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Supervisor Name"
                size="small"
                required
                InputProps={{
                  ...params.InputProps,
                  endAdornment: (
                    <>
                      {loading ? <CircularProgress color="inherit" size={16} /> : null}
                      {params.InputProps.endAdornment}
                    </>
                  ),
                }}
              />
            )}
            sx={{ minWidth: 220 }}
          />
          <TextField
            label="Supervisor PRN"
            value={supervisorPRN}
            size="small"
            InputProps={{ readOnly: true }}
            sx={{ minWidth: 180 }}
            required
          />
        </Stack>
      </Box>
    </Box>
  );
};

export default SupervisorDetails;