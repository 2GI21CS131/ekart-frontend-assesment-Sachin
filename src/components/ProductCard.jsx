/** 
 * @llm-instructions
 * - Comment all logical blocks with `// ****`
 * - Wrap all console logs in `*** ... ***`
 * - Do not modify file structure
 */


import React from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { cart, addToCart, updateQuantity, isInStock } = useCart();
  
  const cartItem = cart.find((item) => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;
  
  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleIncrement = () => {
    updateQuantity(product.id, quantity + 1);
  };

  const handleDecrement = () => {
    updateQuantity(product.id, quantity - 1);
  };
  
  const isOutOfStock = product.stock === 0;
  const isAtMaxStock = cartItem && cartItem.quantity >= product.stock;

  return (
    <div className="product-card" data-testid={`product-card-${product.id}`}>
      <img src={product.image} alt={product.title} className="product-image" />
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">${(product.price / 100).toFixed(2)}</p>
        
        {isOutOfStock ? (
          <div className="out-of-stock" data-testid={`out-of-stock-${product.id}`}>Out of Stock</div>
        ) : (
          <>
            {quantity === 0 ? (
              <button 
                className="add-to-cart-btn"
                data-testid={`add-to-cart-${product.id}`}
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
            ) : (
              <div className="quantity-controls">
                <button
                  className="quantity-btn"
                  data-testid={`dec-catalog-${product.id}`}
                  onClick={handleDecrement}
                >
                  -
                </button>
                <span className="quantity" data-testid={`quantity-${product.id}`}>{quantity}</span>
                <button
                  className="quantity-btn"
                  data-testid={`inc-catalog-${product.id}`}
                  onClick={handleIncrement}
                  disabled={isAtMaxStock}
                >
                  +
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
