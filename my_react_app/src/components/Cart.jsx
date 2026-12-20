function Cart({ cart, onClose, onRemove, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <div className="cart-overlay">
      <div className="cart-box">
        <h2>Your Cart </h2>
        <button onClick={onClose}>Close X</button>

        {cart.length === 0 ? (
          <p>Your cart is empty. Go add some boba!</p>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} className="cart-item" style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: '10px 0', borderBottom: '1px solid #eee' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span> {item.name} x {item.qty}</span>
                  <span>R{item.price * item.qty}</span>
                </div>
                {item.custom && <p style={{ fontSize: 12, color: '#666', margin: 0 }}>{item.custom}</p>}
                <button onClick={() => onRemove(item.id)} style={{ alignSelf: 'flex-start', fontSize: 12 }}>Remove</button>
              </div>
            ))}
            <h3>Total: R{total}</h3>
            <button className="checkout-btn" onClick={onCheckout}>Go to Checkout </button>
          </>
        )}
      </div>
    </div>
  )
}
export default Cart