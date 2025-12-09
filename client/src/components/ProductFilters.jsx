import PropTypes from 'prop-types';
import { useState } from 'react';

function ProductFilters({ formats, query, onChange, loading }) {
  const [localQuery, setLocalQuery] = useState(query);

  const update = (next) => {
    const updated = { ...localQuery, ...next };
    setLocalQuery(updated);
    onChange(updated);
  };

  return (
    <div className="filter-bar">
      <input
        type="search"
        placeholder="아티스트·앨범·레이블 검색"
        value={localQuery.search}
        onChange={(e) => update({ search: e.target.value })}
        disabled={loading}
      />
      <select value={localQuery.format} onChange={(e) => update({ format: e.target.value })} disabled={loading}>
        {formats.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      <select value={localQuery.sort} onChange={(e) => update({ sort: e.target.value })} disabled={loading}>
        <option value="newest">최신순</option>
        <option value="price_asc">가격 낮은순</option>
        <option value="price_desc">가격 높은순</option>
      </select>
    </div>
  );
}

ProductFilters.propTypes = {
  formats: PropTypes.arrayOf(PropTypes.shape({ value: PropTypes.string, label: PropTypes.string })).isRequired,
  query: PropTypes.shape({ search: PropTypes.string, format: PropTypes.string, sort: PropTypes.string }).isRequired,
  onChange: PropTypes.func.isRequired,
  loading: PropTypes.bool
};

ProductFilters.defaultProps = {
  loading: false
};

export default ProductFilters;
