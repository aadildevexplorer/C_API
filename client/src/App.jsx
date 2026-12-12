import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import EditUser from "./pages/EditUser";
import AllUsers from "./pages/AllUsers";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import UserCard from "./components/UserCard";

function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<AllUsers />} />
        <Route path="/edit/:id" element={<EditUser />} />
        <Route path="/user-card" element={<UserCard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
