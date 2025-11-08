import React from "react";
import Hero from "../components/hero.jsx";
import Header from "../components/header.jsx";
import ProductGuides from "../components/ProductGuide.jsx";
import ProductList from "../components/product_list.jsx";

const Home = () => {
  return (
    <div>
      <Header />
      <Hero />
      <ProductGuides />
      <ProductList />
    </div>
  );
};

export default Home;
