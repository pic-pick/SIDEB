import { useEffect, useState, useMemo } from 'react';
import apiClient from './api/client.js';
import ProductFilters from './components/ProductFilters.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import ProductDetail from './components/ProductDetail.jsx';

const formats = [
  { value: '', label: '전체 포맷' },
  { value: 'vinyl', label: 'Vinyl' },
  { value: 'cassette', label: 'Cassette' }
];

function App() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState({ search: '', format: '', sort: 'newest' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchProducts = async (params = {}) => {
    setLoading(true);
    setError('');

    try {
      const { data } = await apiClient.get('/products', { params });
      setProducts(data);
    } catch (err) {
      setError('상품을 불러오는 중 문제가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const onSearch = (nextQuery) => {
    setQuery(nextQuery);
    fetchProducts(nextQuery);
  };

  useEffect(() => {
    fetchProducts(query);
  }, []);

  const highlight = useMemo(() => products.slice(0, 3), [products]);

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">SELECT SHOP</p>
          <h1>Vinyl & Cassette Curations</h1>
          <p className="lede">아날로그 뮤직 러버를 위한 바이닐 · 카세트 큐레이션과 운영 노트를 확인하세요.</p>
        </div>
        <div className="hero-actions">
          <span className="pill">DB: MySQL · API: Node.js · Front: React + axios</span>
          <span className="pill secondary">신규 입고 알림 신청 가능</span>
        </div>
      </header>

      <section className="filters">
        <ProductFilters formats={formats} query={query} onChange={onSearch} loading={loading} />
      </section>

      <section className="highlight">
        <div className="section-head">
          <div>
            <p className="eyebrow">HIGHLIGHT</p>
            <h2>운영진이 먼저 들어본 신보</h2>
          </div>
          <p className="note">목록은 DB에서 불러오며 검색 · 포맷 · 가격 정렬을 지원합니다.</p>
        </div>
        <div className="highlight-grid">
          {highlight.map((item) => (
            <article key={item.id} className="highlight-card" onClick={() => setSelected(item)}>
              <img src={item.cover_url} alt={item.title} />
              <div>
                <p className="eyebrow">{item.format.toUpperCase()}</p>
                <h3>{item.title}</h3>
                <p className="meta">{item.artist} · {item.genre}</p>
              </div>
              <span className="price">₩{Number(item.price).toLocaleString()}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="grid-wrapper">
        <div className="section-head">
          <div>
            <p className="eyebrow">CATALOG</p>
            <h2>큐레이션 리스트</h2>
          </div>
          {error ? <p className="error">{error}</p> : null}
        </div>
        <ProductGrid products={products} onSelect={setSelected} loading={loading} />
      </section>

      <ProductDetail product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

export default App;
