import { useEffect, useState } from "react";
import Product from "./Product";

function ProductsList() {
  const api_url = "https://fakestoreapi.com/products";

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(api_url)
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  console.log(products);

  return (
    <>
      <h2 className="text-center p-3">Our Products</h2>

      <div className="container">
        <div className="row">
          {products.length > 0 ? (
            products.map((product) => (
              <div className="col-3" key={product.id}>
                <Product product={product} showButton={true} />
              </div>
            ))
          ) : (
            <div className="text-center">Loading...</div>
          )}
        </div>
      </div>
    </>
  );
}

export default ProductsList;
