import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Store from "./pages/Store";
import AddProduct from "./pages/AddProduct";
import DailyRecords from "./pages/DailyRecords";
import EditProduct from "./pages/EditProduct";
import Dashboard from "./pages/Dashboard";
import RecordSale from "./pages/RecordSale";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/store" element={<Store />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/daily-records" element={<DailyRecords />} />
          <Route path="/record-sale" element={<RecordSale />} />
          <Route path="/edit-product/:id" element={<EditProduct />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
