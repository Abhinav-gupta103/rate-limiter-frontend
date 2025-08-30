import React, { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";
import { getHealthStats } from "../api/analytics";
import LiveStatsCard from "../components/Live/LiveStatsCard";

function Live() {
  const [health, setHealth] = useState({});

  useEffect(() => {
    const fetchHealth = async () => {
      const { data } = await getHealthStats();
      setHealth(data);
    };
    fetchHealth();
    const interval = setInterval(fetchHealth, 5000); // refresh every 5s
    return () => clearInterval(interval);
  }, []);

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Live Monitoring
      </Typography>
      {Object.keys(health).length > 0 ? (
        <LiveStatsCard stats={health} />
      ) : (
        <p>Loading stats...</p>
      )}
    </Container>
  );
}

export default Live;
