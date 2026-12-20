import { useState } from 'react'

function Checkout({ cart, onPlaceOrder, onBack }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [pickup, setPickup] = useState('Cape Town CBD')
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name || !phone) return alert('Please fill in name and phone')

    onPlaceOrder({ name, phone, pickup })

    const itemsText = cart.map(item =>
      `${item.qty}x ${item.name} - R${item.price * item.qty}${item.custom ? `\n   ${item.custom}` : ''}`
    ).join('\n\n')

    const message = ` NEW ORDER - Cape Boba Co.\n\nName: ${name}\nPhone: ${phone}\nPickup: ${pickup}\n\n${itemsText}\n\nTotal: R${total}\n\nPlease confirm my order!`

    const whatsappUrl = `https://wa.me/27609564580?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  if (cart.length === 0) return <div className="shop"><h2>Cart is empty</h2><button onClick={onBack}>Back to Shop</button></div>

  return (
    <div className="shop">
      <h2>Checkout </h2>
      <p>Total to pay: <b>R{total}</b></p>
      <form onSubmit={handleSubmit} className="form">
        <input placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Phone / WhatsApp" value={phone} onChange={e => setPhone(e.target.value)} />
        <select value={pickup} onChange={e => setPickup(e.target.value)}>
          <option>Cape Town CBD</option>
          <option>Sea Point</option>
          <option>Claremont</option>
          <option>Stellenbosch</option>
        </select>
        <button type="submit">Place Order - Pay on Pickup</button>
      </form>
      <button onClick={onBack} style={{ marginTop: '10px' }}>Back</button>
    </div>
  )
}
export default Checkout