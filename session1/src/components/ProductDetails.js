import { useEffect, useState } from "react";
import Product from "./Product";
import { useParams, Link } from "react-router-dom";

function ProductDetails() {
  const params = useParams();
  const api_url = "https://fakestoreapi.com/products";
  const [product, setProduct] = useState({});

  useEffect(() => {
    fetch(`${api_url}/${params.productId}`)
      .then((response) => response.json())
      .then((product) => setProduct(product));
  }, []);
  console.log(product);

  return (
    <>
      <Link className="nav-link active" aria-current="page" to={"/"}>
        <button type="button" class="btn-close" aria-label="Close"></button>
      </Link>

      <Product product={product} showButton={false} customeStyle={true} />
    </>
  );
}
export default ProductDetails;
