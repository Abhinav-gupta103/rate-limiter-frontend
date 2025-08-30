import React from "react";
import { Card, CardContent, Typography, Grid } from "@mui/material";

function LiveStatsCard({ stats }) {
  return (
    <Card sx={{ marginTop: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Live System Stats
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="subtitle1">Requests per Minute:</Typography>
            <Typography variant="h6">{stats.req_per_min}</Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="subtitle1">System Uptime:</Typography>
            <Typography variant="h6">{stats.uptime}</Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="subtitle1">Denied (last 5 min):</Typography>
            <Typography variant="h6">{stats.denied_last_5m}</Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="subtitle1">Requests (last 5 min):</Typography>
            <Typography variant="h6">{stats.req_last_5m}</Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="subtitle1">Requests (last 1 hour):</Typography>
            <Typography variant="h6">{stats.req_last_1h}</Typography>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}

export default LiveStatsCard;
