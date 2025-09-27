import { useEffect, useState } from "react";
import Product from "./Product";

function ProductList() {
  const api_url = "https://fakestoreapi.com/products";
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(api_url)
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
      })

      .catch(() => console.log("error fetching data ! "));
  }, []);

  console.log(products);
  return (
    <>
      <h2 className="text-center p-3">Our Products</h2>

      <div className="container">
        <div className="row">
          {products.length >= 20 ? (
            products.map((product) => (
              <div className="col-3" key={product.id}>
                <Product
                  product={product}
                  showButton={true}
                  customeStyle={false}
                />
              </div>
            ))
          ) : (
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default ProductList;
