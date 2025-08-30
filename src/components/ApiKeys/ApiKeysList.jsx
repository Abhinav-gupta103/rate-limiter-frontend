import React from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
} from "@mui/material";
import { deleteApiKey } from "../../api/apiKeys";

function ApiKeysList({ apiKeys, onRefresh }) {
  const handleDelete = async (id) => {
    await deleteApiKey(id);
    onRefresh();
  };

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>App Name</TableCell>
          <TableCell>API Key</TableCell>
          <TableCell>Rate Limit/Minute</TableCell>
          <TableCell>Daily Quota</TableCell>
          <TableCell>Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {apiKeys.map((key) => (
          <TableRow key={key.id}>
            <TableCell>{key.appName}</TableCell>
            <TableCell>{key.keyValue}</TableCell>
            <TableCell>{key.rateLimitPerMinute}</TableCell>
            <TableCell>{key.dailyQuota}</TableCell>
            <TableCell>
              <Button color="error" onClick={() => handleDelete(key.id)}>
                Delete
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default ApiKeysList;
