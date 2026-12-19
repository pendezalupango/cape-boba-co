function ProductCard({ product, onAdd }) {
  return (
    <div className="card">
      <div className="card-emoji">{product.image}</div>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p className="price">R{product.price}</p>
      <p>Stock: {product.stock}</p>
      <button onClick={() => onAdd(product)}>Add to Cart +</button>
    </div>
  )
}
export default ProductCard