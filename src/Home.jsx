// Home.jsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from './CartContext'

function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)
  const { addToCart } = useCart()

  useEffect(() => {
    fetch('https://fakestoreapi.com/products?limit=4')
      .then((res) => res.json())
      .then((data) => {
        setFeatured(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Shop Smarter, Live Better</h1>
        <p>
          Discover quality electronics, fashion, and accessories — all in
          one place, at prices that make sense.
        </p>
        <Link to="/products">
          <button className="hero-btn">Shop Now</button>
        </Link>
      </section>

      <section className="categories-preview">
        <h2>Shop by Category</h2>
        <div className="category-links">
          <Link to="/products/category/electronics">Electronics</Link>
          <Link to="/products/category/jewelery">Jewelery</Link>
          <Link to="/products/category/men's clothing">Men's Clothing</Link>
          <Link to="/products/category/women's clothing">Women's Clothing</Link>
        </div>
      </section>

      <section className="featured-section">
        <h2>Featured Products</h2>

        {loading ? (
          <p>Loading featured products...</p>
        ) : (
          <div className="products-grid">
            {featured.map((product) => (
              <div key={product.id} className="product-card">
                <Link to={`/products/${product.id}`}>
                  <img src={product.image} alt={product.title} />
                  <h3>{product.title}</h3>
                </Link>
                <p>${product.price}</p>
                <button onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Home