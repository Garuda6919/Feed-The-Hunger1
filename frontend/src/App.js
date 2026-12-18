
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import DonatePage from "./pages/DonatePage";
import RequestPage from "./pages/RequestPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import AwarenessPage from "./pages/AwarenessPage";
import ContactPage from "./pages/ContactPage";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import UserDashboard from "./pages/UserDashboard";
import ProtectedRoute from "./ProtectedRoute";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/donate" element={<DonatePage />} />
            <Route path="/request" element={<RequestPage />} />
          </Route>

          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/awareness" element={<AwarenessPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<UserDashboard />} />

          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin-login" element={<AdminLogin />} />
        </Routes>

        <Footer />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
