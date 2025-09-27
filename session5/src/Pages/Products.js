import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
function Products() {
  const api_url = "http://localhost:5000/products";
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getAllProduct();
  }, []);

  const getAllProduct = () => {
    fetch(api_url)
      .then((response) => response.json())
      .then((data) => setProducts(data));
  };

  const deleteProduct = (product) => {
    Swal.fire({
      title: `Are You Shure To Delete  This Product ?`,
      showCancelButton: true,
    }).then((res) => {
      if (res.isConfirmed) {
        fetch(`${api_url}/${product.id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => getAllProduct());
      }
    });
  };
  return (
    <>
      <h1>Products Page</h1>
      <Link to={"/products/add"} className="btn btn-success mt-3">
        Add New Product
      </Link>

      <table className="table table-striped mt-5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Price</th>
            <th>Category</th>
            <th>Operations</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.title}</td>
              <td>{product.price}</td>
              <td>{product.category}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteProduct(product)}
                >
                  Delete
                </button>
                <Link
                  className="btn btn-info btn-sm"
                  to={`/products/${product.id}`}
                >
                  View
                </Link>
                <Link
                  className="btn btn-primary btn-sm"
                  to={`/products/edit/${product.id}`}
                >
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
export default Products;
