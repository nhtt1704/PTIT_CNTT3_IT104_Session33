import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="container">
        <div className="page-header">
          <h1>Shopping Cart</h1>
        </div>
        <div className="row">
          {/*Danh sach san pham*/}
          <ProductList></ProductList>
          {/*Gio hang*/}
          <Cart></Cart>
        </div>
      </div>
    </>
  );
}

export default App;
