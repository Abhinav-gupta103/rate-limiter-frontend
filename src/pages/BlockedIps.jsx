import React, { useEffect, useState } from "react";
import { Container, Typography, Button, Dialog } from "@mui/material";
import BlockedIpList from "../components/Blocks/BlockedIpList";
import BlockIpForm from "../components/Blocks/BlockIpForm";
import { getBlockedIps } from "../api/blocks";

function BlockedIps() {
  const [blockedIps, setBlockedIps] = useState([]);
  const [open, setOpen] = useState(false);

  const fetchBlockedIps = async () => {
    const { data } = await getBlockedIps();
    setBlockedIps(data);
  };

  useEffect(() => {
    fetchBlockedIps();
  }, []);

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Blocked IPs
      </Typography>
      <Button variant="contained" color="primary" onClick={() => setOpen(true)}>
        Block IP
      </Button>
      <BlockedIpList blockedIps={blockedIps} onRefresh={fetchBlockedIps} />
      <Dialog open={open} onClose={() => setOpen(false)}>
        <BlockIpForm
          onSuccess={() => {
            setOpen(false);
            fetchBlockedIps();
          }}
        />
      </Dialog>
    </Container>
  );
}

export default BlockedIps;
