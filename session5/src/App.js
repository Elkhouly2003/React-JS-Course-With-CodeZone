import "./App.css";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import Contact from "./Pages/Contact";
import AddProduct from "./Pages/AddProduct";
import ProductDetails from "./Pages/ProductDetails";
import EditProduct from "./Pages/EditProduct";

function App() {
  return (
    <div className="App">
      <h1>Hello World</h1>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="contact" element={<Contact />} />
        <Route path="products/add" element={<AddProduct />} />
        <Route path="products/:productId" element={<ProductDetails />} />
        <Route path="products/edit/:productId" element={<EditProduct />} />
      </Routes>
    </div>
  );
}

export default App;
