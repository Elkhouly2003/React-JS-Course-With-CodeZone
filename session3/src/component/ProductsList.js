import List from "./List";
import "./ProductList.css";
import "bootstrap/dist/css/bootstrap.min.css";

import Product from "./Product";
import { useEffect, useState } from "react";

function ProducstList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);

  const productsData = products.map((product) => {
    return <Product product={product} key={product.id} />;
  });
  return (
    <div className="product-list">
      {products.length < 20 ? (
        <div className="d-flex flex-column align-items-center">
          <div className="spinner-grow" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <span className="mt-2">Loading...</span>
        </div>
      ) : null}
      {productsData}
    </div>
  );
}
export default ProducstList;
