import React, { useState } from "react";
import { useDispatch } from "react-redux";
import bread from "../images/bread.jpg";
import pizza from "../images/pizza.jpg";
import hamberger from "../images/Hamburger.jpg";
import cake from "../images/Cake.jpg";

const data = [
  { id: 1, name: "Pizza", price: 30, description: "pizza1", image: pizza },
  { id: 2, name: "Hamburger", price: 15, description: "hamberger1", image: hamberger },
  { id: 3, name: "Bread", price: 20, description: "bread1", image: bread },
  { id: 4, name: "Cake", price: 10, description: "cake1", image: cake },
];

export default function ProductList() {
  const dispatch = useDispatch();

  const [quantities, setQuantities] = useState<{ [key: number]: number }>({});

  const handleChange = (id: number, value: number) => {
    setQuantities({
      ...quantities,
      [id]: value,
    });
  };

  const handleAdd = (product: any) => {
    const qty = quantities[product.id] || 1; 
    dispatch({
      type: "ADD_TO_CART",
      payload: { ...product, quantity: qty },
    });
  };

  return (
    <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
      <div className="panel panel-primary">
        <div className="panel-heading">
          <h1 className="panel-title">List Products</h1>
        </div>
        <div className="panel-body" id="list-product">
          {data.map((product) => (
            <div key={product.id} className="media product">
              <div className="media-left">
                <a href="#">
                  <img className="media-object" src={product.image} alt={product.name} />
                </a>
              </div>
              <div className="media-body">
                <h4 className="media-heading">{product.name}</h4>
                <p>{product.description}</p>
                <input
                  name={`quantity-product-${product.id}`}
                  type="number"
                  min={1}
                  defaultValue={1}
                  onChange={(e) => handleChange(product.id, Number(e.target.value))}
                />
                <a
                  data-product={product.id}
                  className="price"
                  onClick={() => handleAdd(product)}
                  style={{ cursor: "pointer" }}
                >
                  {product.price} USD
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
