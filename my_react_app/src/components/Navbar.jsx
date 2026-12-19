function Navbar({ cartCount, onCartClick, onShopClick, onAdminClick }) {
  return (
    <nav className="navbar">
      <h1 onClick={onShopClick} style={{ cursor: 'pointer' }}>🧋 Cape Boba Co.</h1>
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={onAdminClick} style={{ background: 'white', color: '#2d1a12' }}>Admin</button>
        <button onClick={onCartClick}>🛒 Cart ({cartCount})</button>
      </div>
    </nav>
  )
}
export default Navbar