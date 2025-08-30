import React, { useState } from "react";
import { TextField, Button, DialogContent, DialogActions } from "@mui/material";
import { createApiKey } from "../../api/apiKeys";

function ApiKeyForm({ onSuccess }) {
  const [appName, setAppName] = useState("");
  const [rateLimit, setRateLimit] = useState("");
  const [dailyQuota, setDailyQuota] = useState("");

  const handleSubmit = async () => {
    await createApiKey({ appName, rateLimitPerMinute: rateLimit, dailyQuota });
    onSuccess();
  };

  return (
    <DialogContent>
      <TextField
        fullWidth
        label="App Name"
        value={appName}
        onChange={(e) => setAppName(e.target.value)}
      />
      <TextField
        fullWidth
        label="Rate Limit Per Minute"
        type="number"
        value={rateLimit}
        onChange={(e) => setRateLimit(e.target.value)}
      />
      <TextField
        fullWidth
        label="Daily Quota"
        type="number"
        value={dailyQuota}
        onChange={(e) => setDailyQuota(e.target.value)}
      />
      <DialogActions>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          Save
        </Button>
      </DialogActions>
    </DialogContent>
  );
}

export default ApiKeyForm;
