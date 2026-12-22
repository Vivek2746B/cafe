import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import './MenuCard.css';

const dietLabels = {
  veg: 'Vegetarian',
  egg: 'Contains egg',
  nonveg: 'Non-vegetarian'
};

const MenuCard = ({ item }) => {
  const { addItem, decreaseItem, getQuantity } = useCart();
  const [imageFailed, setImageFailed] = useState(false);
  const quantity = getQuantity(item.id);
  const showImage = Boolean(item.image) && !imageFailed;

  return (
    <div className="menu-card">
      {item.signature && <span className="menu-card-ribbon">House Favourite</span>}

      <div className="menu-card-image">
        {showImage ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="menu-card-placeholder" role="img" aria-label={`Photo of ${item.name} coming soon`}>
            <span className="menu-card-placeholder-mark">&#9749;</span>
            <span className="menu-card-placeholder-text">Photo coming soon</span>
          </div>
        )}
      </div>

      <div className="menu-card-content">
        <h3>
          {item.diet && (
            <span
              className={`diet-marker diet-${item.diet}`}
              title={dietLabels[item.diet]}
              aria-label={dietLabels[item.diet]}
            />
          )}
          {item.name}
        </h3>

        <p>{item.description}</p>

        {item.tags && item.tags.length > 0 && (
          <ul className="menu-card-tags">
            {item.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}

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
