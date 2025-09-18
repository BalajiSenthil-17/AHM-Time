import React, { useContext, useEffect } from "react";
import {
  Box,
  TextField,
  Typography,
  Paper,
  Stack,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormLabel,
} from "@mui/material";
import { ApiContext } from "../contexts/ApiContext";

const shiftOptions = [
  { label: "Morning", value: "Morning" },
  { label: "Evening", value: "Evening" },
  { label: "Night", value: "Night" },
];

const updateTypeOptions = [
  { label: "Missing check in fingerprint", value: "MissingCheckIn" },
  { label: "Missing checkout fingerprint", value: "MissingCheckOut" },
  { label: "Both", value: "Both" },
];

const FingerprintUpdateDetails = () => {
  const { fingerprintDetails, handleFingerprintDetailsChange } = useContext(ApiContext);

  const [fields, setFields] = React.useState(fingerprintDetails);

  useEffect(() => {
    handleFingerprintDetailsChange(fields);
    // eslint-disable-next-line
  }, [fields]);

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
          display: "inline-block",
        }}
      >
        <Typography variant="h6" sx={{ color: "#fff", fontWeight: 600 }}>
          Fingerprint Update details
        </Typography>
      </Paper>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
        autoComplete="off"
      >
        <Stack direction="row" spacing={2} sx={{ flex: 1 }}>
          <TextField
            label="Missing Date From"
            type="date"
            value={fields.missingFrom}
            onChange={e => setFields(f => ({ ...f, missingFrom: e.target.value }))}
            InputLabelProps={{ shrink: true }}
            size="small"
            required
          />
          <TextField
            label="Missing Date To"
            type="date"
            value={fields.missingTo}
            onChange={e => setFields(f => ({ ...f, missingTo: e.target.value }))}
            InputLabelProps={{ shrink: true }}
            size="small"
            required
          />
          <Box>
            <FormLabel sx={{ fontSize: 13, mb: 0.5 }}>Shift</FormLabel>
            <RadioGroup
              row
              value={fields.shift}
              onChange={e => setFields(f => ({ ...f, shift: e.target.value }))}
              name="shift"
            >
              {shiftOptions.map((opt) => (
                <FormControlLabel
                  key={opt.value}
                  value={opt.value}
                  control={<Radio required />}
                  label={opt.label}
                />
              ))}
            </RadioGroup>
          </Box>
          <Box>
            <FormLabel sx={{ fontSize: 13, mb: 0.5 }}>Type of Update</FormLabel>
            <RadioGroup
              row
              value={fields.updateType}
              onChange={e => setFields(f => ({ ...f, updateType: e.target.value }))}
              name="updateType"
            >
              {updateTypeOptions.map((opt) => (
                <FormControlLabel
                  key={opt.value}
                  value={opt.value}
                  control={<Radio required />}
                  label={opt.label}
                />
              ))}
            </RadioGroup>
          </Box>
          <TextField
            label="Reason for update"
            multiline
            minRows={2}
            value={fields.reason}
            onChange={e => setFields(f => ({ ...f, reason: e.target.value }))}
            size="small"
            sx={{ minWidth: 220 }}
            required
          />
          <TextField
            label="Actual Arrival Time"
            type="time"
            value={fields.actualArrival}
            onChange={e => setFields(f => ({ ...f, actualArrival: e.target.value }))}
            InputLabelProps={{ shrink: true }}
            size="small"
            required
          />
          <TextField
            label="Actual Departure Time"
            type="time"
            value={fields.actualDeparture}
            onChange={e => setFields(f => ({ ...f, actualDeparture: e.target.value }))}
            InputLabelProps={{ shrink: true }}
            size="small"
            required
          />
        </Stack>
      </Box>
    </Box>
  );
};

export default FingerprintUpdateDetails;