import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Shop from './pages/Shop'
import Cart from './components/Cart'
import Checkout from './pages/Checkout'
import Admin from './pages/Admin'
import { products as initialProducts } from './data/products'
import './index.css'

function App() {
  const [products, setProducts] = useState(initialProducts)
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cape-boba-cart')
    return saved ? JSON.parse(saved) : []
  })
  const [orders, setOrders] = useState([])
  const [page, setPage] = useState('shop') // shop | checkout | admin | success
  const [showCart, setShowCart] = useState(false)

  useEffect(() => {
    localStorage.setItem('cape-boba-cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => {
    setCart(prev => {
      const found = prev.find(item => item.id === product.id)
      if (found) return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
      return [...prev, { ...product, qty: 1 }]
    })
  }
  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id))

  const placeOrder = (customer) => {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
    const newOrder = { id: Date.now(), customer, items: cart, total, date: new Date().toLocaleString() }
    setOrders(prev => [...prev, newOrder])
    setCart([])
    setPage('success')
  }

  const addProduct = (newProduct) => {
    setProducts(prev => [...prev, { ...newProduct, id: Date.now() }])
  }
  const deleteProduct = (id) => setProducts(prev => prev.filter(p => p.id !== id))

  return (
    <div>
      <Navbar
        cartCount={cart.reduce((sum, i) => sum + i.qty, 0)}
        onCartClick={() => setShowCart(true)}
        onShopClick={() => setPage('shop')}
        onAdminClick={() => setPage('admin')}
      />

      {page === 'shop' && <Shop products={products} onAdd={addToCart} />}
      {page === 'checkout' && <Checkout cart={cart} onPlaceOrder={placeOrder} onBack={() => setPage('shop')} />}
      {page === 'admin' && <Admin products={products} orders={orders} onAddProduct={addProduct} onDeleteProduct={deleteProduct} onBack={() => setPage('shop')} />}
      {page === 'success' && (
        <div className="shop" style={{ textAlign: 'center' }}>
          <h2>Order Placed! 🎉🧋</h2>
          <p>Thank you! Your boba is being prepared. Show this at pickup.</p>
          <button onClick={() => setPage('shop')}>Back to Shop</button>
        </div>
      )}

      {showCart && <Cart cart={cart} onClose={() => setShowCart(false)} onRemove={removeFromCart} onCheckout={() => { setShowCart(false); setPage('checkout') }} />}
    </div>
  )
}
export default App