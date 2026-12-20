import { useState } from 'react'
import ProductCard from '../components/ProductCard'

function Shop({ products, onAdd }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)
  const [sweetness, setSweetness] = useState('100%')
  const [ice, setIce] = useState('Normal Ice')
  const [topping, setTopping] = useState('Normal')

  const filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'All' || p.category === category
    return matchesSearch && matchesCategory
  })

  const toppingPrice = topping === 'Extra Pearls' ? 10 : topping === 'Extra Jelly' ? 10 : topping === 'Extra Popping Boba' ? 15 : 0

  const handleAddCustomised = () => {
    if (!selected) return
    const customProduct = {
      ...selected,
      id: `${selected.id}-${sweetness}-${ice}-${topping}-${Date.now()}`,
      name: `${selected.name}`,
      price: selected.price + toppingPrice,
      custom: `Sweetness: ${sweetness} • Ice: ${ice} • Topping: ${topping}${toppingPrice > 0 ? ` (+R${toppingPrice})` : ''}`
    }
    onAdd(customProduct)
    setSelected(null)
    setSweetness('100%')
    setIce('Normal Ice')
    setTopping('Normal')
  }

  return (
    <div className="shop">
      <h2>Our Menu </h2>
      <p>Freshly made in Cape Town. Order now, pick up in store.</p>

      <input
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <div className="filters">
        <button onClick={() => setCategory('All')}>All</button>
        <button onClick={() => setCategory('Milk Tea')}>Milk Tea</button>
        <button onClick={() => setCategory('Slush')}>Slush</button>
        <button onClick={() => setCategory('Specials')}>Specials</button>
        <button onClick={() => setCategory('Kits')}>Kits</button>
      </div>

      <div className="grid">
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} onAdd={() => setSelected(product)} />
        ))}
      </div>

      {selected && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 16 }}>
          <div style={{ background: 'white', padding: 24, borderRadius: 16, maxWidth: 420, width: '100%' }}>
            <h3 style={{ marginTop: 0 }}>{selected.name} — R{selected.price}</h3>
            <p style={{ color: '#666' }}>Customise your drink:</p>

            <p><b>Sweetness</b></p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['0%', '50%', '100%', 'Extra Sweet'].map(s => (
                <button key={s} onClick={() => setSweetness(s)} style={{ padding: '8px 12px', borderRadius: 20, border: sweetness === s ? '2px solid black' : '1px solid #ddd', background: sweetness === s ? '#000' : '#fff', color: sweetness === s ? '#fff' : '#000', cursor: 'pointer' }}>{s}</button>
              ))}
            </div>

            <p><b>Ice</b></p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['No Ice', 'Less Ice', 'Normal Ice'].map(i => (
                <button key={i} onClick={() => setIce(i)} style={{ padding: '8px 12px', borderRadius: 20, border: ice === i ? '2px solid black' : '1px solid #ddd', background: ice === i ? '#000' : '#fff', color: ice === i ? '#fff' : '#000', cursor: 'pointer' }}>{i}</button>
              ))}
            </div>

            <p><b>Toppings</b></p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['Normal', 'Extra Pearls (+R10)', 'Extra Jelly (+R10)', 'Extra Popping Boba (+R15)'].map(t => {
                const val = t.replace(' (+R10)', '').replace(' (+R15)', '')
                return <button key={t} onClick={() => setTopping(val)} style={{ padding: '8px 12px', borderRadius: 20, border: topping === val ? '2px solid black' : '1px solid #ddd', background: topping === val ? '#000' : '#fff', color: topping === val ? '#fff' : '#000', cursor: 'pointer' }}>{t}</button>
              })}
            </div>

            <p style={{ marginTop: 16 }}><b>Total: R{selected.price + toppingPrice}</b></p>

            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <button onClick={() => setSelected(null)} style={{ flex: 1, padding: 12, borderRadius: 10, cursor: 'pointer' }}>Cancel</button>
              <button onClick={handleAddCustomised} style={{ flex: 2, padding: 12, borderRadius: 10, background: '#000', color: '#fff', cursor: 'pointer' }}>Add to Cart — R{selected.price + toppingPrice}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
export default Shop