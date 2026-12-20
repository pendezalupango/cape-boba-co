function ProductCard({ product, onAdd }) {
  return (
    <div className="card">
        <img src={product.image} alt={product.name} className="card-img" />
      
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p className="price">R{product.price}</p>
      <p>Stock: {product.stock}</p>
      <button onClick={() => onAdd(product)}>Add to Cart +</button>
    </div>
  )
}
export default ProductCard