import React from "react";
import Header from "../components/header.jsx";
import ProductGuide from "../components/productguide";
import Product_list from "../components/product_list";

const products = () => {
  return (
    <div>
      <Header />
      <ProductGuide />
      <Product_list />
    </div>
  );
};

export default products;
