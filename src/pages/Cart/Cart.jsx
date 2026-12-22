import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { items, addItem, decreaseItem, removeItem, clearCart, totalItems, totalPrice } = useCart();
  const [placedOrder, setPlacedOrder] = useState(null);

  const handlePlaceOrder = () => {
    setPlacedOrder({ reference: Math.floor(100000 + Math.random() * 900000), total: totalPrice });
    clearCart();
  };

  if (placedOrder) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart-confirmation">
            <span className="cart-confirmation-mark">&#9749;</span>
            <h1>Order placed</h1>
            <p>
              Thanks! Your order reference is <strong>#{placedOrder.reference}</strong>.
              It'll be ready at the counter shortly.
            </p>
            <p className="cart-confirmation-total">
              Total paid: <strong>${placedOrder.total.toFixed(2)}</strong>
            </p>
            <Link to="/menu" className="cart-checkout-btn">Order something else</Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart-empty">
            <span className="cart-empty-mark">&#9749;</span>
            <h1>Your order is empty</h1>
            <p>Nothing here yet. Have a look at what's brewing.</p>
            <Link to="/menu" className="cart-checkout-btn">Browse the menu</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="cart-title">Your Order</h1>
        <p className="cart-subtitle">
          {totalItems} {totalItems === 1 ? 'item' : 'items'} ready to go
        </p>

        <div className="cart-layout">
          <ul className="cart-items">
            {items.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </div>

                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <span className="cart-item-unit">${item.price.toFixed(2)} each</span>
                </div>

                <div className="cart-quantity">
                  <button
                    type="button"
                    onClick={() => decreaseItem(item.id)}
                    aria-label={`Remove one ${item.name}`}
                  >
                    &minus;
                  </button>
                  <span className="cart-quantity-value">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => addItem(item)}
                    aria-label={`Add one more ${item.name}`}
                  >
                    +
                  </button>
                </div>

                <span className="cart-item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>

                <button
                  type="button"
                  className="cart-item-remove"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.name} from the order`}
                >
                  &times;
                </button>
              </li>
            ))}
          </ul>

          <aside className="cart-summary">
            <h2>Summary</h2>

            <div className="cart-summary-row">
              <span>Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <div className="cart-summary-row cart-summary-total">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <button type="button" className="cart-checkout-btn" onClick={handlePlaceOrder}>
              Place Order
            </button>

            <button type="button" className="cart-clear-btn" onClick={clearCart}>
              Clear order
            </button>

            <Link to="/menu" className="cart-continue-link">Add more items</Link>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Cart;
