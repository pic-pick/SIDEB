import PropTypes from 'prop-types';

function ProductCard({ product, onClick }) {
  return (
    <article className="card" onClick={onClick}>
      <img src={product.cover_url} alt={product.title} loading="lazy" />
      <div className="card-body">
        <p className="eyebrow">{product.format.toUpperCase()}</p>
        <h3>{product.title}</h3>
        <p className="meta">{product.artist} · {product.genre}</p>
        <div className="badge-row">
          <span className="pill secondary">{product.release_year || 'N/A'}</span>
          <span className="pill">{product.condition_grade}</span>
        </div>
        <div className="card-footer">
          <span className="price">₩{Number(product.price).toLocaleString()}</span>
          <span className="catalog">{product.label} / {product.catalog_number}</span>
        </div>
      </div>
    </article>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number,
    title: PropTypes.string,
    artist: PropTypes.string,
    genre: PropTypes.string,
    format: PropTypes.string,
    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    release_year: PropTypes.number,
    condition_grade: PropTypes.string,
    cover_url: PropTypes.string,
    label: PropTypes.string,
    catalog_number: PropTypes.string
  }).isRequired,
  onClick: PropTypes.func.isRequired
};

export default ProductCard;
