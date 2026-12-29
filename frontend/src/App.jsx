import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ReportItem from "./pages/ReportItem.jsx";
import BrowseItems from "./pages/BrowseItems.jsx";
import ItemDetails from "./pages/ItemDetails.jsx";

export default function App() {
  return <><Navbar /><Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/report" element={<ReportItem />} />
    <Route path="/browse" element={<BrowseItems />} />
    <Route path="/items/:id" element={<ItemDetails />} />
    <Route path="*" element={<main className="page"><h1>Page not found</h1></main>} />
  </Routes><footer className="footer">Campus Lost & Found Portal <span>•</span> Add your name and roll number here before submission</footer></>;
<Footer />
}

