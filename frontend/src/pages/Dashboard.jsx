import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboard } from "../services/dashboard.service.js";
import { getItems } from "../services/item.service.js";
import ItemList from "../components/ItemList.jsx";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([getDashboard(), getItems()]).then(([s, items]) => {
      setStats(s); setRecent(items.slice(0, 3));
    }).catch(e => setError(e.message));
  }, []);
  const cards = stats ? [
    ["Total reports", stats.totalReports, "▤"], ["Lost items", stats.totalLost, "⌕"],
    ["Found items", stats.totalFound, "✧"], ["Open reports", stats.totalOpen, "◷"],
    ["Returned", stats.totalReturned, "✓"]
  ] : [];
  return <main className="page">
    <section className="hero"><div><p className="eyebrow">YOUR CAMPUS, CONNECTED</p><h1>Lost something?<br/><span>Let's find it.</span></h1><p className="hero-copy">A shared space to report lost belongings and reunite found items with their owners.</p><div className="hero-actions"><Link className="button primary" to="/report">Report an item <span>↗</span></Link><Link className="button light" to="/browse">Browse reports</Link></div></div><div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="search-illustration">⌕</div><div className="float-note note-one">FOUND <b>Keys</b></div><div className="float-note note-two">LOST <b>Notebook</b></div></div></section>
    <div className="section-heading"><div><p className="eyebrow">AT A GLANCE</p><h2>Portal overview</h2></div></div>
    {error && <p className="error">{error} — make sure the backend and MongoDB are running.</p>}
    <section className="stats-grid">{cards.map(([label, value, icon]) => <div className="stat-card" key={label}><span className="stat-icon">{icon}</span><p>{label}</p><strong>{value}</strong></div>)}</section>
    <div className="section-heading"><div><p className="eyebrow">LATEST ACTIVITY</p><h2>Recent reports</h2></div><Link to="/browse" className="text-link">View all reports →</Link></div>
    <ItemList items={recent} />
  </main>;
}
