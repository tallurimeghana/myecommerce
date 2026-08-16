import { Routes, Route } from 'react-router-dom'
import Navbar from './Navbar'
import Home from './Home'
import Products from './Products'
import ProductCategory from './ProductCategory'
import ProductDetails from './ProductDetails'
import Cart from './Cart'
import Checkout from './Checkout'
import NotFound from './NotFound'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />}>
          <Route path="category/:categoryName" element={<ProductCategory />} />
        </Route>

        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App