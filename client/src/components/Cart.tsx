import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

export default function Cart() {
  const cart = useSelector((state: any) => state.cart);
  const dispatch = useDispatch();

  const [message, setMessage] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [updateItem, setUpdateItem] = useState<any>(null);
  const [newQuantity, setNewQuantity] = useState<number>(1);

  const totalPrice = cart.reduce(
    (sum: number, item: any) => sum + item.price * item.quantity,
    0
  );

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (confirmDelete) {
      dispatch({ type: "DELETE_FROM_CART", payload: id });
      setMessage("Delete cart successfully");
      setTimeout(() => setMessage(""), 2000);
    }
  };

  const openUpdateModal = (item: any) => {
    setUpdateItem(item);
    setNewQuantity(item.quantity);
    setShowModal(true);
  };

  const handleUpdate = () => {
    dispatch({
      type: "UPDATE_CART",
      payload: { id: updateItem.id, quantity: newQuantity },
    });
    setShowModal(false);
    setMessage("Update cart successfully");
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
      <div className="panel panel-danger">
        <div className="panel-heading">
          <h1 className="panel-title">Your Cart</h1>
        </div>
        <div className="panel-body">
          <table className="table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Name</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="my-cart-body">
              {cart.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: "center" }}>
                    Empty product in your cart
                  </td>
                </tr>
              ) : (
                cart.map((item: any, index: number) => (
                  <tr key={item.id}>
                    <th scope="row">{index + 1}</th>
                    <td>{item.name}</td>
                    <td>{item.price.toLocaleString()} USD</td>
                    <td>
                      <input
                        type="number"
                        value={item.quantity}
                        readOnly
                        style={{ width: "60px", textAlign: "center" }}
                      />
                    </td>
                    <td>
                      <a
                        className="label label-info update-cart-item"
                        data-product={item.id}
                        onClick={() => openUpdateModal(item)}
                        style={{ cursor: "pointer" }}
                      >
                        Update
                      </a>{" "}
                      <a
                        className="label label-danger delete-cart-item"
                        data-product={item.id}
                        onClick={() => handleDelete(item.id)}
                        style={{ cursor: "pointer" }}
                      >
                        Delete
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>

            {cart.length > 0 && (
              <tfoot id="my-cart-footer">
                <tr>
                  <td colSpan={4}>
                    There are <b>{cart.length}</b> items in your shopping cart.
                  </td>
                  <td colSpan={2} className="total-price text-left">
                    {totalPrice.toLocaleString()} USD
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>

      {message && (
        <div className="alert alert-success" role="alert" id="mnotification">
          {message}
        </div>
      )}

      {showModal && (
        <div className="modal" style={{ display: "block" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h4 className="modal-title">Update Quantity</h4>
                <button
                  type="button"
                  className="close"
                  onClick={() => setShowModal(false)}
                >
                  ×
                </button>
              </div>
              <div className="modal-body">
                <input
                  type="number"
                  min={1}
                  value={newQuantity}
                  onChange={(e) => setNewQuantity(Number(e.target.value))}
                  style={{ width: "100%", padding: "5px" }}
                />
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleUpdate}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
