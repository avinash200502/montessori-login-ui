import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";

const App = () => (
  <Router>
    <Routes>
      <Route path="/login" element={<Login />} />
      {/* Add other routes as needed */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  </Router>
);

export default App;
