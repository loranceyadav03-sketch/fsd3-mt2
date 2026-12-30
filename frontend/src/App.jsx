import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ReportItem from "./pages/ReportItem.jsx";
import BrowseItems from "./pages/BrowseItems.jsx";
import ItemDetails from "./pages/ItemDetails.jsx";
import Events from "./pages/Events.jsx";
import CreateEvent from "./pages/CreateEvent.jsx";
import EventDetails from "./pages/EventDetails.jsx";

export default function App() {
  return <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/report" element={<ReportItem />} />
      <Route path="/browse" element={<BrowseItems />} />
      <Route path="/items/:id" element={<ItemDetails />} />
      <Route path="/events" element={<Events />} />
      <Route path="/events/create" element={<CreateEvent />} />
      <Route path="/events/:id" element={<EventDetails />} />
      <Route path="*" element={<main className="page"><h1>Page not found</h1></main>} />
    </Routes>
    <Footer />
  </>;
}

