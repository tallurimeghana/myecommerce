// Checkout.jsx
import { useState, useId } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from './CartContext'

function Checkout() {
  const { items, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()
  const idPrefix = useId()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address'
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required'
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required'
    }

    if (!formData.zip.trim()) {
      newErrors.zip = 'ZIP code is required'
    } else if (!/^\d{4,6}$/.test(formData.zip)) {
      newErrors.zip = 'Enter a valid ZIP code'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true)
      clearCart()
    }
  }

  if (submitted) {
    return (
      <div className="checkout-success">
        <h1>Order Placed!</h1>
        <p>Thank you, {formData.name}. Your order has been received.</p>
        <button onClick={() => navigate('/products')}>Continue Shopping</button>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="checkout-page">
        <h1>Checkout</h1>
        <p>Your cart is empty. Add some products before checking out.</p>
        <button onClick={() => navigate('/products')}>Browse Products</button>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-summary">
        <h2>Order Total: ${cartTotal.toFixed(2)}</h2>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor={`${idPrefix}-name`}>Full Name</label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error-msg">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor={`${idPrefix}-email`}>Email</label>
          <input
            id={`${idPrefix}-email`}
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="error-msg">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor={`${idPrefix}-address`}>Address</label>
          <input
            id={`${idPrefix}-address`}
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
          />
          {errors.address && <span className="error-msg">{errors.address}</span>}
        </div>

        <div className="form-group">
          <label htmlFor={`${idPrefix}-city`}>City</label>
          <input
            id={`${idPrefix}-city`}
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
          />
          {errors.city && <span className="error-msg">{errors.city}</span>}
        </div>

        <div className="form-group">
          <label htmlFor={`${idPrefix}-zip`}>ZIP Code</label>
          <input
            id={`${idPrefix}-zip`}
            type="text"
            name="zip"
            value={formData.zip}
            onChange={handleChange}
          />
          {errors.zip && <span className="error-msg">{errors.zip}</span>}
        </div>

        <button type="submit">Place Order</button>
      </form>
    </div>
  )
}

export default Checkout