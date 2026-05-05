import { useState } from "react";
import "./App.css";

function App() {
  const [shipments, setShipments] = useState([
    { id: "ORD001", customer: "Rahul Sharma", location: "Pune", status: "In Transit", date: "20 May" },
    { id: "ORD002", customer: "Priya Verma", location: "Nagpur", status: "Delivered", date: "19 May" },
    { id: "ORD003", customer: "Amit Patel", location: "Mumbai", status: "Pending", date: "18 May" },
  ]);

  const [search, setSearch] = useState("");

  const filtered = shipments.filter((s) =>
    s.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>🚚 LogiTrack</h2>
        <ul>
          <li className="active">Dashboard</li>
          <li>Shipments</li>
          <li>Reports</li>
          <li>Settings</li>
        </ul>
      </aside>

      {/* MAIN */}
      <main className="main">
        <header className="topbar">
          <h1>Dashboard</h1>
        </header>

        {/* STATS */}
        <div className="stats">
          <div className="card stat">Total: 156</div>
          <div className="card stat">In Transit: 68</div>
          <div className="card stat">Delivered: 75</div>
          <div className="card stat">Pending: 13</div>
        </div>

        {/* TABLE */}
        <div className="card">
          <div className="table-header">
            <h2>Shipment List</h2>
            <input
              placeholder="Search Order ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Location</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((s, i) => (
                <tr key={i}>
                  <td>{s.id}</td>
                  <td>{s.customer}</td>
                  <td>{s.location}</td>
                  <td>
                    <span className={`badge ${s.status.replace(" ", "")}`}>
                      {s.status}
                    </span>
                  </td>
                  <td>{s.date}</td>
                  <td>
                    <button className="edit">✏️</button>
                    <button className="delete">🗑</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default App;
