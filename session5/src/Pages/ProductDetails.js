import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const api_url = "http://localhost:5000/products";
  const [product, setProduct] = useState({});
  const { productId } = useParams();

  useEffect(() => {
    fetch(`${api_url}/${productId}`)
      .then((response) => response.json())
      .then((data) => setProduct(data));
  }, []);

  return (
    <div className="product-custome">
      <img src={product.image} className="card-img-top" alt={product.title} />
      <div className="card-body">
        <h5 className="card-title">{product.title}</h5>
        <p className="card-text">{product.description}</p>
        <h3>Price : {product.price}$</h3>
        <h4>Category : {product.category}</h4>
      </div>
    </div>
  );
}
export default ProductDetails;
