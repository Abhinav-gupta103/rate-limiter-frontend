// src/pages/Dashboard.jsx
import React, { useState, useEffect } from "react";
import { Container, Typography, Button, Dialog } from "@mui/material";
import ApiKeysList from "../components/ApiKeys/ApiKeysList";
import ApiKeyForm from "../components/ApiKeys/ApiKeyForm";
import { getApiKeys } from "../api/apiKeys";

function Dashboard() {
  const [apiKeys, setApiKeys] = useState([]);
  const [open, setOpen] = useState(false);

  const fetchKeys = async () => {
    try {
      const { data } = await getApiKeys();
      setApiKeys(data);
    } catch (error) {
      console.error("Error fetching API keys:", error);
    }
  };

  useEffect(() => {
    fetchKeys();
  }, []);

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        API Keys
      </Typography>
      <Button variant="contained" color="primary" onClick={() => setOpen(true)}>
        Create API Key
      </Button>
      <ApiKeysList apiKeys={apiKeys} onRefresh={fetchKeys} />
      <Dialog open={open} onClose={() => setOpen(false)}>
        <ApiKeyForm
          onSuccess={() => {
            setOpen(false);
            fetchKeys();
          }}
        />
      </Dialog>
    </Container>
  );
}

export default Dashboard;
