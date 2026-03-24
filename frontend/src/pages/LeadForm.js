import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function LeadForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({});
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (id) {
      axios.get(`http://127.0.0.1:8000/api/leads/${id}/`, {
        headers: { Authorization: `Bearer ${token}` }
      }).then(res => setForm(res.data));
    }
  }, [id,token]);

  const submit = () => {
    if (id) {
      axios.patch(`http://127.0.0.1:8000/api/leads/${id}/`, form, {
        headers: { Authorization: `Bearer ${token}` }
      }).then(()=>navigate("/leads"));
    } else {
      axios.post("http://127.0.0.1:8000/api/leads/", form, {
        headers: { Authorization: `Bearer ${token}` }
      }).then(()=>navigate("/leads"));
    }
  };

  return (
    <div className="card">
      <h2>{id ? "Edit Lead" : "Add Lead"}</h2>

      <input placeholder="Name"
      value={form.name || ""}
      onChange={(e)=>setForm({...form,name:e.target.value})} />

      <input placeholder="Email"
      value={form.email || ""}
      onChange={(e)=>setForm({...form,email:e.target.value})} />

      <input placeholder="Phone"
      value={form.phone || ""}
      onChange={(e)=>setForm({...form,phone:e.target.value})} />

      <input placeholder="Source"
      value={form.source || ""}
      onChange={(e)=>setForm({...form,source:e.target.value})} />

      <button className="btn-primary" onClick={submit}>
        Save
      </button>
    </div>
  );
}

export default LeadForm;