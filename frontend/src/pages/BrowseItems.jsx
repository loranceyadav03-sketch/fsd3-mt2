import { useEffect, useState } from "react";
import ItemList from "../components/ItemList.jsx";
import { deleteItem, getItems } from "../services/item.service.js";

export default function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [reportType, setReportType] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");
  async function load() {
    try { setItems(await getItems({ search, reportType, category })); setError(""); }
    catch (e) { setError(e.message); }
  }
  useEffect(() => { load(); }, [search, reportType, category]);
  async function remove(id) {
    if (!window.confirm("Delete this item report?")) return;
    try { await deleteItem(id); await load(); } catch (e) { setError(e.message); }
  }
  return <main className="page">
    <p className="eyebrow">CAMPUS COMMUNITY</p><h1 className="page-title">Browse reports</h1>
    <p className="muted intro">Search reports and help return belongings to their owners.</p>
    <section className="filters">
      <input aria-label="Search by item name" placeholder="⌕  Search item name..." value={search} onChange={e => setSearch(e.target.value)} />
      <select aria-label="Filter report type" value={reportType} onChange={e => setReportType(e.target.value)}><option value="">All report types</option><option>Lost</option><option>Found</option></select>
      <select aria-label="Filter category" value={category} onChange={e => setCategory(e.target.value)}><option value="">All categories</option>{["Electronics","ID Card","Books","Bags","Accessories","Other"].map(x => <option key={x}>{x}</option>)}</select>
    </section>
    {error && <p className="error">{error} — check your backend connection.</p>}
    <ItemList items={items} onDelete={remove} />
  </main>;
}
