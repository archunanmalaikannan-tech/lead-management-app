import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Leads() {
  const [leads, setLeads] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/leads/", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setLeads(res.data));
  }, [token]);

  const deleteLead = (id) => {
    axios.delete(`http://127.0.0.1:8000/api/leads/${id}/`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(()=>window.location.reload());
  };

  return (
    <div>
      <Link to="/add">
        <button className="btn-primary" style={{margin:"20px"}}>
          Add Lead
        </button>
      </Link>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Source</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {leads.map(lead => (
            <tr key={lead.id}>
              <td>{lead.name}</td>
              <td>{lead.email}</td>
              <td>{lead.phone}</td>
              <td>{lead.source}</td>
              <td className="actions">
                <Link to={`/edit/${lead.id}`}>
                  <button className="btn-edit">Edit</button>
                </Link>

                <button
                  className="btn-danger"
                  onClick={()=>deleteLead(lead.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Leads;