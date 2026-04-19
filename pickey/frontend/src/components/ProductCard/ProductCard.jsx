import './ProductCard.css';

const DEFAULT_IMG = 'https://via.placeholder.com/150x150?text=No+Image';

function ProductCard({ keyboard }) {
  const { name, price, imageUrl } = keyboard;

  return (
    <div className="product-card">
      <div className="product-img">
        <img
          src={imageUrl || DEFAULT_IMG}
          alt={name}
          onError={(e) => { e.target.src = DEFAULT_IMG; }}
        />
      </div>
      <div className="product-info">
        <h4>{name}</h4>
        <p className="price">{price.toLocaleString()}원 ~</p>
      </div>
    </div>
  );
}

export default ProductCard;
