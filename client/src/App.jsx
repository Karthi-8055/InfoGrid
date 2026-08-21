import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Universal from "./pages/Universal";
import CSE from "./pages/CSE.jsx";
import AIML from "./pages/AIML";
import Mech from "./pages/Mech";
import Departments from "./pages/Departments";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<Home />} />
        <Route path="/universal" element={<Universal />} />
        <Route path="/cse" element={<CSE />} />
        <Route path="/aiml" element={<AIML />} />
        <Route path="/mech" element={<Mech />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

