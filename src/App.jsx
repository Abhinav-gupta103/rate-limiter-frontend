import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Container } from "@mui/material";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Live from "./pages/Live";
import BlockedIps from "./pages/BlockedIps";
import TestTool from "./pages/TestTool";

function App() {
  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" style={{ flexGrow: 1 }}>
            API Rate Limiter
          </Typography>
          <Button color="inherit" component={Link} to="/dashboard">
            Dashboard
          </Button>
          <Button color="inherit" component={Link} to="/analytics">
            Analytics
          </Button>
          <Button color="inherit" component={Link} to="/live">
            Live
          </Button>
          <Button color="inherit" component={Link} to="/blocked">
            Blocked IPs
          </Button>
          <Button color="inherit" component={Link} to="/test">
            Test Tool
          </Button>
        </Toolbar>
      </AppBar>
      <Container style={{ marginTop: "20px" }}>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/live" element={<Live />} />
          <Route path="/blocked" element={<BlockedIps />} />
          <Route path="/test" element={<TestTool />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
