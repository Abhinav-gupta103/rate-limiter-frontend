import React, { useState } from "react";
import { TextField, Button, DialogContent, DialogActions } from "@mui/material";
import { blockIp } from "../../api/blocks";

function BlockIpForm({ onSuccess }) {
  const [ip, setIp] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!ip) {
      setError("IP Address is required");
      return;
    }
    setError("");
    await blockIp(ip, reason);
    onSuccess();
  };

  return (
    <DialogContent>
      <TextField
        fullWidth
        label="IP Address"
        value={ip}
        onChange={(e) => setIp(e.target.value)}
        required
        error={!!error}
        helperText={error}
        style={{ marginBottom: "10px" }}
      />
      <TextField
        fullWidth
        label="Reason"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        style={{ marginBottom: "10px" }}
      />
      <DialogActions>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          Block
        </Button>
      </DialogActions>
    </DialogContent>
  );
}

export default BlockIpForm;
