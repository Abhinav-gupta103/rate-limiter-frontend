import React from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
} from "@mui/material";
import { unblockIp } from "../../api/blocks";

function BlockedIpList({ blockedIps, onRefresh }) {
  const handleUnblock = async (ip) => {
    await unblockIp(ip);
    onRefresh();
  };

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>IP Address</TableCell>
          <TableCell>Reason</TableCell>
          <TableCell>Blocked Until</TableCell>
          <TableCell>Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {blockedIps.map((item, index) => (
          <TableRow key={index}>
            <TableCell>{item.ipAddress}</TableCell>
            <TableCell>{item.reason}</TableCell>
            <TableCell>{item.blockedUntil}</TableCell>
            <TableCell>
              <Button
                color="error"
                onClick={() => handleUnblock(item.ipAddress)}
              >
                Unblock
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default BlockedIpList;
