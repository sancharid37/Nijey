// src/App.jsx

import { Routes, Route } from "react-router-dom";
import NavBar from "./components/navbar/NavBar.jsx";
import Signup from "./pages/Signup.jsx";
import Login from "./pages/Login.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import Container from "./components/common/Container/Container.jsx";
import SectionHeading from "./components/common/SectionHeading/SectionHeading.jsx";
import Button from "./components/common/Button/Button.jsx";
import ProductCard from "./components/product/ProductCard/ProductCard.jsx";
import { sampleProducts } from "./lib/sampleProducts.js";
import Footer from "./components/Footer/Footer.jsx";
import Hero from "./components/home/Hero/Hero.jsx";

;

function ShopHome() {
  return (
    <>
      <Hero />
      <Container>
        <div id="new-arrivals" style={{ padding: "2rem 0" }}>
          <SectionHeading
            title="New arrivals"
            subtitle="One of a kind. Once it's gone, it's gone."
          />
          <div className="product-grid">
            {sampleProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<ShopHome />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
      <Footer/>
    </>
  );
}

export default App;