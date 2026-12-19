import { useState } from 'react'
import ProductCard from '../components/ProductCard'

function Shop({ products, onAdd }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'All' || p.category === category
    return matchesSearch && matchesCategory
  })

  return (
    <div className="shop">
      <h2>Our Menu 🧋</h2>
      <p>Freshly made in Cape Town. Order now, pick up in store.</p>

      <input
        placeholder="Search boba... e.g. taro"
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
          <ProductCard key={product.id} product={product} onAdd={onAdd} />
        ))}
      </div>
    </div>
  )
}
export default Shop