import { useState } from 'react'

function Admin({ products, orders, onAddProduct, onDeleteProduct, onBack }) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('Milk Tea')
  const [description, setDescription] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    if (!name || !price) return alert('Add name and price')
    onAddProduct({ name, price: Number(price), category, description, image: '🧋', stock: 20 })
    setName(''); setPrice(''); setDescription('')
  }

  return (
    <div className="shop">
      <h2>Admin Dashboard 🔐</h2>
      <button onClick={onBack}>Back to Shop</button>

      <h3 style={{ marginTop: '20px' }}>Add New Boba</h3>
      <form onSubmit={handleAdd} className="form">
        <input placeholder="Name e.g. Oreo Boba" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Price e.g. 85" type="number" value={price} onChange={e => setPrice(e.target.value)} />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option>Milk Tea</option><option>Slush</option><option>Specials</option><option>Kits</option>
        </select>
        <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
        <button type="submit">Add Product</button>
      </form>

      <h3 style={{ marginTop: '20px' }}>Products ({products.length})</h3>
      {products.map(p => (
        <div key={p.id} className="cart-item"><span>{p.name} - R{p.price}</span><button onClick={() => onDeleteProduct(p.id)}>Delete</button></div>
      ))}

      <h3 style={{ marginTop: '20px' }}>Orders ({orders.length})</h3>
      {orders.length === 0 ? <p>No orders yet. Try checkout.</p> : orders.map(o => (
        <div key={o.id} className="cart-item"><span>{o.customer.name} - R{o.total} - {o.customer.pickup}</span><span>{o.items.map(i => i.name).join(', ')}</span></div>
      ))}
    </div>
  )
}
export default Admin