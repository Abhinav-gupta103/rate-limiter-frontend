import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
} from "@mui/material";
import { checkLimit } from "../../api/rateLimit";
import { getApiKeys } from "../../api/apiKeys";

function TestRateLimitForm() {
  const [apiKeys, setApiKeys] = useState([]);
  const [selectedApiKey, setSelectedApiKey] = useState("");
  const [endpoint, setEndpoint] = useState("");
  const [ip, setIp] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    const fetchKeys = async () => {
      try {
        const { data } = await getApiKeys();
        setApiKeys(data);
      } catch (error) {
        console.error("Failed to fetch API keys", error);
      }
    };
    fetchKeys();
  }, []);

  const handleSubmit = async () => {
    if (!selectedApiKey) {
      alert("Please select an API Key");
      return;
    }
    if (!ip) {
      alert("Please Enter the IP Address");
      return;
    }
    try {
      const { data } = await checkLimit(selectedApiKey, endpoint, ip);
      setResult(data);
    } catch (error) {
      console.log(error);

      setResult({ error: "Request blocked or failed" });
    }
  };

  return (
    <>
      <Card>
        <CardContent>
          <Typography variant="h6">Rate Limit Test</Typography>

          <FormControl fullWidth style={{ marginBottom: "10px" }}>
            <InputLabel>Select API Key</InputLabel>
            <Select
              value={selectedApiKey}
              onChange={(e) => setSelectedApiKey(e.target.value)}
            >
              {apiKeys.map((key) => (
                <MenuItem key={key.id} value={key.keyValue}>
                  {key.appName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Endpoint"
            value={endpoint}
            onChange={(e) => setEndpoint(e.target.value)}
            style={{ marginBottom: "10px" }}
          />

          <TextField
            fullWidth
            label="IP Address"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            style={{ marginBottom: "10px" }}
          />

          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Test
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card style={{ marginTop: "20px" }}>
          <CardContent>
            <Typography variant="h6">Result:</Typography>
            <Typography>{JSON.stringify(result, null, 2)}</Typography>
          </CardContent>
        </Card>
      )}
    </>
  );
}

export default TestRateLimitForm;
