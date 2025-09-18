import React, { useContext, useEffect } from "react";
import {
  Box,
  TextField,
  Typography,
  Paper,
  Stack
} from "@mui/material";
import { ApiContext } from "../contexts/ApiContext";

const ExcuseDetails = () => {
  const { excuseDetails, handleExcuseDetailsChange } = useContext(ApiContext);

  // Local state for controlled fields
  const [fields, setFields] = React.useState(excuseDetails);

  useEffect(() => {
    handleExcuseDetailsChange(fields);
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
          display: "inline-block"
        }}
      >
        <Typography variant="h6" sx={{ color: "#fff", fontWeight: 600 }}>
          Excuse details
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
          <TextField
            label="Excused Date"
            type="date"
            value={fields.excuseDate}
            onChange={e => setFields(f => ({ ...f, excuseDate: e.target.value }))}
            InputLabelProps={{ shrink: true }}
            size="small"
            required
          />
          <TextField
            label="From Time"
            type="datetime-local"
            value={fields.fromTime}
            onChange={e => setFields(f => ({ ...f, fromTime: e.target.value }))}
            InputLabelProps={{ shrink: true }}
            size="small"
            required
          />
          <TextField
            label="To Time"
            type="datetime-local"
            value={fields.toTime}
            onChange={e => setFields(f => ({ ...f, toTime: e.target.value }))}
            InputLabelProps={{ shrink: true }}
            size="small"
            required
          />
          <TextField
            label="Reason for Excuse"
            multiline
            minRows={2}
            value={fields.reason}
            onChange={e => setFields(f => ({ ...f, reason: e.target.value }))}
            size="small"
            sx={{ minWidth: 220 }}
            required
          />
        </Stack>
      </Box>
    </Box>
  );
};

export default ExcuseDetails;