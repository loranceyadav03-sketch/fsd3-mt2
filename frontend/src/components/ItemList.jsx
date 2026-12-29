import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";

export default function ItemList({ items, onDelete }) {
  if (!items.length) return <div className="empty">No reports found. Try changing your filters or report an item.</div>;
  return <div className="item-grid">{items.map(item => <article className="item-card" key={item._id}>
    <div className="item-top"><span className={`type-tag ${item.reportType.toLowerCase()}`}>{item.reportType}</span><StatusBadge status={item.status} /></div>
    <p className="category">{item.category}</p>
    <h3>{item.itemName}</h3>
    <p className="muted clamp">{item.description}</p>
    <div className="item-meta"><span>⌖ {item.location}</span><span>{new Date(item.reportDate).toLocaleDateString()}</span></div>
    <div className="card-actions"><Link className="button small" to={`/items/${item._id}`}>View details</Link>
      {onDelete && <button className="button small danger-outline" onClick={() => onDelete(item._id)}>Delete</button>}
    </div>
  </article>)}</div>;
}
