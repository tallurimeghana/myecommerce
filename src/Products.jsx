// Products.jsx
import { useState, useEffect } from 'react'
import { useSearchParams, Link, Outlet, useLocation } from 'react-router-dom'
import { useCart } from './CartContext'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const { addToCart } = useCart()
  const location = useLocation()

  const search = searchParams.get('search') || ''
  const sort = searchParams.get('sort') || ''

  useEffect(() => {
    setLoading(true)
    setError(null)

    fetch('https://fakestoreapi.com/products')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch products')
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
  }, [])

  const handleSearchChange = (e) => {
    const params = new URLSearchParams(searchParams)
    if (e.target.value) {
      params.set('search', e.target.value)
    } else {
      params.delete('search')
    }
    setSearchParams(params)
  }

  const handleSortChange = (e) => {
    const params = new URLSearchParams(searchParams)
    if (e.target.value) {
      params.set('sort', e.target.value)
    } else {
      params.delete('sort')
    }
    setSearchParams(params)
  }

  let filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  if (sort === 'low-high') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price)
  } else if (sort === 'high-low') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price)
  }

  // If a nested category route is active, render only the Outlet
  const isNestedRoute = location.pathname !== '/products'

  if (isNestedRoute) {
    return <Outlet />
  }

  if (loading) return <p>Loading products...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <div className="products-page">
      <h1>Our Products</h1>

      <div className="products-controls">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={handleSearchChange}
        />

        <select value={sort} onChange={handleSortChange}>
          <option value="">Sort by</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>

      <div className="products-grid">
        {filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <Link to={`/products/${product.id}`}>
                <img src={product.image} alt={product.title} />
                <h3>{product.title}</h3>
              </Link>
              <p>${product.price}</p>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Products