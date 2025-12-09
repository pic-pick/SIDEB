import PropTypes from 'prop-types';
import ProductCard from './ProductCard.jsx';

function ProductGrid({ products, loading, onSelect }) {
  if (loading) {
    return <div className="loading">불러오는 중...</div>;
  }

  if (!products.length) {
    return <div className="empty">등록된 상품이 없습니다.</div>;
  }

  return (
    <div className="grid">
      {products.map((item) => (
        <ProductCard key={item.id} product={item} onClick={() => onSelect(item)} />
      ))}
    </div>
  );
}

ProductGrid.propTypes = {
  products: PropTypes.arrayOf(PropTypes.object).isRequired,
  loading: PropTypes.bool,
  onSelect: PropTypes.func.isRequired
};

ProductGrid.defaultProps = {
  loading: false
};

export default ProductGrid;
