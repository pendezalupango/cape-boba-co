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
  const [lastOrder, setLastOrder] = useState(null)
  const [page, setPage] = useState('shop') // shop | checkout | admin | success

// SECRET ADMIN ACCESS - only you know this link
useEffect(() => {
  if (window.location.hash === '#admin') {
    setPage('admin')
  }
}, [])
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
    setLastOrder(newOrder)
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
      />

      {page === 'shop' && <Shop products={products} onAdd={addToCart} />}
      {page === 'checkout' && <Checkout cart={cart} onPlaceOrder={placeOrder} onBack={() => setPage('shop')} />}
      {page === 'admin' && <Admin products={products} orders={orders} onAddProduct={addProduct} onDeleteProduct={deleteProduct} onBack={() => setPage('shop')} />}
      {page === 'success' && lastOrder && (
        <div className="shop" style={{ textAlign: 'center', maxWidth: '450px', margin: '20px auto', background: 'white', padding: '25px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
          <h2>Order Placed! </h2>
          <p>Thank you {lastOrder.customer.name}! Your boba is being prepared.</p>

          <div style={{ background: '#FFF5F5', border: '2px dashed #FF6B9D', borderRadius: '15px', padding: '15px', textAlign: 'left', margin: '15px 0' }}>
            <p style={{ textAlign: 'center', margin: '0 0 10px 0' }}><b>SHOW THIS AT PICKUP</b></p>
            <p><b>Order #:</b> {String(lastOrder.id).slice(-4)}</p>
            <p><b>Name:</b> {lastOrder.customer.name}</p>
            <p><b>Pickup:</b> {lastOrder.customer.pickup}</p>
            <p><b>Date:</b> {lastOrder.date}</p>
            <hr />
            {lastOrder.items.map((item, i) => (
              <div key={i} style={{ marginBottom: '8px' }}>
                <b>{item.qty}x {item.name}</b> - R{item.price * item.qty}
                {item.custom && <div style={{ fontSize: '13px', color: '#666' }}>{item.custom}</div>}
              </div>
            ))}
            <hr />
            <p style={{ fontSize: '18px', textAlign: 'right' }}><b>Total: R{lastOrder.total}</b></p>
            <p style={{ textAlign: 'center', fontSize: '13px', color: '#888' }}>Pay on Pickup • Please screenshot this!</p>
          </div>

          <button onClick={() => setPage('shop')}>Back to Shop</button>
        </div>
      )}

      {showCart && <Cart cart={cart} onClose={() => setShowCart(false)} onRemove={removeFromCart} onCheckout={() => { setShowCart(false); setPage('checkout') }} />}
    </div>
  )
}
export default App