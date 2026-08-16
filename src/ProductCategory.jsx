// ProductCategory.jsx
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from './CartContext'

function ProductCategory() {
  const { categoryName } = useParams()
  const { addToCart } = useCart()

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    fetch(`https://fakestoreapi.com/products/category/${categoryName}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load category')
        return res.json()
      })
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [categoryName])

  if (loading) return <p>Loading {categoryName}...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <div className="category-page">
      <h2>Category: {categoryName}</h2>

      {products.length === 0 ? (
        <p>No products found in this category.</p>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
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
    </div>
  )
}

export default ProductCategory