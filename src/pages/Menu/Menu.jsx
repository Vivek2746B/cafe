import { useState } from 'react';
import MenuCard from '../../components/MenuCard/MenuCard';
import { menuItems, categories } from '../../data/menuItems';
import './Menu.css';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems =
    activeCategory === 'all'
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="menu-page">
      <div className="container">
        <h1>Cafe Menu</h1>
        <p className="menu-intro">
          South Indian flavours and European cafe classics, cooked to order.
          Everything is made fresh, so a few minutes' wait is normal.
        </p>

        <div className="menu-categories">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="menu-legend">
          <span className="menu-legend-item">
            <span className="diet-marker diet-veg" aria-hidden="true" /> Vegetarian
          </span>
          <span className="menu-legend-item">
            <span className="diet-marker diet-egg" aria-hidden="true" /> Contains egg
          </span>
          <span className="menu-legend-item">
            <span className="diet-marker diet-nonveg" aria-hidden="true" /> Non-vegetarian
          </span>
        </div>

        <p className="menu-count">
          Showing {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
        </p>

        <div className="menu-grid">
          {filteredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        <p className="menu-note">
          Allergen information is a guide only. Please tell us about any allergies when ordering.
        </p>
      </div>
    </div>
  );
};

export default Menu;
