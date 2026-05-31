import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import HomePage from "./Landing Page/Home/HomePage.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AboutPage } from "./Landing Page/About/AboutPage.jsx";
import { ProductPage } from "./Landing Page/Products/ProductPage.jsx";
import { PricingPage } from "./Landing Page/Pricing/PricingPage.jsx";
import { SupportPage } from "./Landing Page/Support/SupportPage.jsx";
import { Singup } from "./Landing Page/Singup/Singup.jsx";
import { Navbar } from "./Landing Page/Navbar.jsx";
import { Footer } from "./Landing Page/Footer.jsx";
import NotFound from "./Landing Page/NotFound.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/signup" element={<Singup />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/products" element={<ProductPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="*" element={<NotFound/>} />
    </Routes>
    <Footer />
  </BrowserRouter>,
);
