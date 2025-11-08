import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import React from "react";
import Home from "./pages/home.jsx";
import Product from "./pages/products.jsx";
import NotFound from "./pages/NotFound.jsx"; // ✅ Import it

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/best-products" element={<Product />} />
        <Route path="*" element={<NotFound />} /> {/* ✅ Catch-all route */}
      </Routes>
    </Router>
  );
};

export default App;
