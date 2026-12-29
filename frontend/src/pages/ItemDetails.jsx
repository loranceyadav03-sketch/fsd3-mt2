import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge.jsx";
import { getItem, updateItem } from "../services/item.service.js";

export default function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { getItem(id).then(setItem).catch(e => setError(e.message)); }, [id]);
  async function changeStatus(status) {
    try { setItem(await updateItem(id, { status })); } catch (e) { setError(e.message); }
  }
  if (error) return <main className="page"><p className="error">{error}</p><Link to="/browse">← Back to reports</Link></main>;
  if (!item) return <main className="page">Loading item details...</main>;
  return <main className="page narrow">
    <Link to="/browse" className="text-link">← Back to reports</Link>
    <div className="detail-card">
      <div className="item-top"><span className={`type-tag ${item.reportType.toLowerCase()}`}>{item.reportType}</span><StatusBadge status={item.status} /></div>
      <p className="eyebrow">{item.category}</p><h1 className="page-title">{item.itemName}</h1>
      <p className="detail-description">{item.description}</p>
      <div className="detail-grid">
        <div><small>LOCATION</small><b>{item.location}</b></div>
        <div><small>REPORT DATE</small><b>{new Date(item.reportDate).toLocaleDateString()}</b></div>
        <div><small>STUDENT</small><b>{item.studentName}</b></div>
        <div><small>ROLL NUMBER</small><b>{item.rollNumber}</b></div>
        <div><small>CONTACT EMAIL</small><b>{item.contactEmail}</b></div>
        <div><small>CREATED</small><b>{new Date(item.createdAt).toLocaleDateString()}</b></div>
      </div>
      <div className="status-controls"><h3>Update report status</h3>
        {["Open","Claimed","Returned"].map(s => <button key={s} onClick={() => changeStatus(s)} className={`button ${item.status === s ? "primary" : "light"}`}>{s}</button>)}
      </div>
    </div>
  </main>;
}
