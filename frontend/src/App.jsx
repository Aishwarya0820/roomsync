import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import RoomDetails from "./pages/RoomDetails";
import MyBookings from "./pages/MyBookings";
import OwnerRequests from "./pages/OwnerRequests";
import Search from "./pages/Search";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Watchlist from "./pages/Watchlist";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<Search />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/watchlist" element={<Watchlist />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/rooms/:id" element={<RoomDetails />} />
      <Route path="/my-bookings" element={<MyBookings />} />
      <Route path="/owner-requests" element={<OwnerRequests />} />
    </Routes>
  );
}

export default App;