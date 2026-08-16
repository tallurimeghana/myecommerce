// Cart.jsx
import { Link } from 'react-router-dom'
import { useCart } from './CartContext'

function Cart() {
  const { items, cartTotal, removeFromCart, updateQuantity, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="cart-page empty-cart">
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/products">Browse Products</Link>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>

      <div className="cart-items">
        {items.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} />

            <div className="cart-item-info">
              <h3>{item.title}</h3>
              <p>${item.price}</p>
            </div>

            <div className="cart-item-quantity">
              <label htmlFor={`qty-${item.id}`}>Qty:</label>
              <input
                id={`qty-${item.id}`}
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) =>
                  updateQuantity(item.id, Number(e.target.value))
                }
              />
            </div>

            <p className="cart-item-subtotal">
              ${(item.price * item.quantity).toFixed(2)}
            </p>

            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h2>Total: ${cartTotal.toFixed(2)}</h2>
        <button onClick={clearCart}>Clear Cart</button>
        <Link to="/checkout">
          <button>Proceed to Checkout</button>
        </Link>
      </div>
    </div>
  )
}

export default Cart