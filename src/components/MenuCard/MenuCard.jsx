import { useCart } from '../../context/CartContext';
import './MenuCard.css';

const MenuCard = ({ item }) => {
  const { addItem, decreaseItem, getQuantity } = useCart();
  const quantity = getQuantity(item.id);

  return (
    <div className="menu-card">
      <div className="menu-card-image">
        <img src={item.image} alt={item.name} loading="lazy" />
      </div>
      <div className="menu-card-content">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="menu-card-footer">
          <span className="price">${item.price.toFixed(2)}</span>

          {quantity === 0 ? (
            <button type="button" className="btn-add" onClick={() => addItem(item)}>
              Add to Order
            </button>
          ) : (
            <div className="menu-card-stepper">
              <button
                type="button"
                onClick={() => decreaseItem(item.id)}
                aria-label={`Remove one ${item.name}`}
              >
                &minus;
              </button>
              <span className="menu-card-stepper-value">{quantity}</span>
              <button
                type="button"
                onClick={() => addItem(item)}
                aria-label={`Add one more ${item.name}`}
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
