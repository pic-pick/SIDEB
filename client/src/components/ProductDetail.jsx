import PropTypes from 'prop-types';

function ProductDetail({ product, onClose }) {
  if (!product) return null;

  return (
    <div className="drawer" role="dialog" aria-modal="true">
      <div className="drawer__backdrop" onClick={onClose} />
      <div className="drawer__panel">
        <button className="close" type="button" onClick={onClose} aria-label="닫기">×</button>
        <div className="drawer__body">
          <img src={product.cover_url} alt={product.title} />
          <div className="drawer__content">
            <p className="eyebrow">{product.format.toUpperCase()}</p>
            <h3>{product.title}</h3>
            <p className="meta">{product.artist} · {product.label} · {product.catalog_number}</p>
            <p className="price">₩{Number(product.price).toLocaleString()}</p>
            <div className="badges">
              <span className="pill secondary">{product.genre}</span>
              <span className="pill">{product.release_year}</span>
              <span className="pill">컨디션 {product.condition_grade}</span>
            </div>
            <p className="description">{product.description}</p>
            {product.featured_tracks ? (
              <div className="tracks">
                <p className="eyebrow">추천 트랙</p>
                <p>{product.featured_tracks}</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

ProductDetail.propTypes = {
  product: PropTypes.shape({
    title: PropTypes.string,
    format: PropTypes.string,
    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    cover_url: PropTypes.string,
    artist: PropTypes.string,
    label: PropTypes.string,
    catalog_number: PropTypes.string,
    genre: PropTypes.string,
    release_year: PropTypes.number,
    condition_grade: PropTypes.string,
    description: PropTypes.string,
    featured_tracks: PropTypes.string
  }),
  onClose: PropTypes.func.isRequired
};

ProductDetail.defaultProps = {
  product: null
};

export default ProductDetail;
