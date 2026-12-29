import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm.jsx";
import { createItem } from "../services/item.service.js";

export default function ReportItem() {
  const navigate = useNavigate();
  async function submit(data) {
    await createItem(data);
    navigate("/browse");
  }
  return <main className="page narrow">
    <p className="eyebrow">MAKE A REPORT</p><h1 className="page-title">Tell us what happened.</h1>
    <p className="muted intro">Share a few details so the campus community can help.</p>
    <ItemForm onSubmit={submit} />
  </main>;
}
