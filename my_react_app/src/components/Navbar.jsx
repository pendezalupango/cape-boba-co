function Navbar({ cartCount, onCartClick, onShopClick, onAdminClick }) {
  return (
    <nav className="navbar">
      <h1 onClick={onShopClick} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <img src="/images/logo.png.jpg" alt="Cape Boba Co logo" style={{ width: '100px', height: '100px', objectFit: 'contain' }} />
        Cape Boba Co.
      </h1>
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={onCartClick}> Cart ({cartCount})</button>
      </div>
    </nav>
  )
}
export default Navbar