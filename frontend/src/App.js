import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Leads from "./pages/Leads";
import LeadForm from "./pages/LeadForm";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/leads" element={<Leads />} />
        <Route path="/add" element={<LeadForm />} />
        <Route path="/edit/:id" element={<LeadForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;