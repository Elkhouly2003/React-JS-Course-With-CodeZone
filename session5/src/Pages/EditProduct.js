import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

function EditProduct() {
  const { productId } = useParams();
  const [product, setProduct] = useState({});
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState();
  const api_url = "http://localhost:5000/products";
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`${api_url}/${productId}`).then((res) => {
      setProduct(res.data);
      setPrice(res.data.price);
      setTitle(res.data.title);
    });
  }, []);

  const formSubmit = (e) => {
    e.preventDefault();
    axios
      .put(`${api_url}/${productId}`, {
        title: title,
        price: price,
      })
      .then((res) => {
        console.log(res);
      });
    navigate("/products");
  };

  return (
    <>
      <form onSubmit={formSubmit}>
        <div className="mb-3">
          <label htmlFor="productTitle" className="form-label">
            Title
          </label>
          <input
            type="text"
            className="form-control"
            id="productTitle"
            aria-describedby="Product title"
            placeholder={product.title}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="productPrice" className="form-label">
            Price
          </label>
          <input
            type="number"
            className="form-control"
            id="productPrice"
            placeholder={product.price}
            aria-describedby="Product Price"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Uppdate
        </button>
      </form>
    </>
  );
}
export default EditProduct;
