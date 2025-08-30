import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { getApiKeys } from "../api/apiKeys";
import { getViolationsByAppName, getViolations } from "../api/analytics";

function Analytics() {
  const [violations, setViolations] = useState([]);
  const [apps, setApps] = useState([]);
  const [selectedApp, setSelectedApp] = useState("");

  useEffect(() => {
    fetchApps();
    fetchViolations();
  }, []);

  const fetchApps = async () => {
    try {
      const { data } = await getApiKeys();
      setApps(data);
    } catch (error) {
      console.error("Error fetching apps", error);
    }
  };

  const fetchViolations = async (appName = "") => {
    try {
      const { data } = appName
        ? await getViolationsByAppName(10, appName)
        : await getViolations(10);
      setViolations(data);
    } catch (error) {
      console.error("Error fetching violations", error);
    }
  };

  const handleAppChange = (event) => {
    const value = event.target.value;
    setSelectedApp(value);
    fetchViolations(value);
  };

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Analytics
      </Typography>

      <Card sx={{ marginBottom: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Filter Violations by App
          </Typography>
          <FormControl fullWidth>
            <InputLabel>Select App</InputLabel>
            <Select value={selectedApp} onChange={handleAppChange}>
              <MenuItem value="">All Apps</MenuItem>
              {apps.map((app) => (
                <MenuItem key={app.id} value={app.id}>
                  {app.appName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Recent Violations
          </Typography>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>App Name</TableCell>
                <TableCell>Reason</TableCell>
                <TableCell>Timestamp</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {violations?.length > 0 ? (
                violations.map((v, index) => (
                  <TableRow key={index}>
                    <TableCell>{v.apiKey}</TableCell>
                    <TableCell>{v.reason}</TableCell>
                    <TableCell>{v.timestamp}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} align="center">
                    No violations found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

export default Analytics;
