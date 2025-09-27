import { Link } from "react-router-dom";

function Product(props) {
  const { product, showButton, customeStyle } = props;
  const className = customeStyle ? "product-custome" : "card";
  return (
    <>
      <div className={className}>
        <img src={product.image} className="card-img-top" alt={product.title} />
        <div className="card-body">
          <h5 className="card-title">{product.title}</h5>
          <p className="card-text">{product.description}</p>
          <h3>Price : {product.price}$</h3>
          <h4>Category : {product.category}</h4>
        </div>

        {showButton && (
          <Link className="btn btn-primary" to={`/product/${product.id}`}>
            Details
          </Link>
        )}

        {customeStyle && (
          <Link className="nav-link active" aria-current="page" to={"/"}>
            <button type="button" class="btn-close" aria-label="Close"></button>
          </Link>
        )}
      </div>
    </>
  );
}
export default Product;
