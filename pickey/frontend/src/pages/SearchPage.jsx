import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header/Header';
import FilterPanel from '../components/Filter/FilterPanel';
import ProductCard from '../components/ProductCard/ProductCard';
import Pagination from '../components/Pagination/Pagination';
import Footer from '../components/Footer/Footer';
import useKeyboards from '../hooks/useKeyboards';
import './SearchPage.css';

const EMPTY_FILTERS = {
  switchType: null,
  noiseLevel: null,
  formFactor: null,
  connectionType: null,
  priceMin: null,
  priceMax: null,
};

function SearchPage() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => ({
    ...EMPTY_FILTERS,
    switchType: searchParams.get('switchType') || null,
  }));
  const [inputValue, setInputValue] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      switchType: searchParams.get('switchType') || null,
    }));
  }, [searchParams]);

  const handleSearch = () => setQuery(inputValue.trim() || '');

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  const { data: keyboards, loading, error, page, setPage, hasNext, hasPrev } = useKeyboards({ ...filters, query: query || null });

  const handlePageChange = (next) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="search-page">
      <Header />
      <div className="search-hero">
        <div className="search-bar-wrap">
          <input
            type="text"
            placeholder="키보드 이름, 브랜드 검색..."
            className="search-input"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <span className="search-icon" onClick={handleSearch} style={{ cursor: 'pointer' }}>🔍</span>
        </div>
      </div>
      <div className="search-layout">
        <FilterPanel filters={filters} onChange={setFilters} />

        <main className="search-results">
          <div className="results-header">
            <h2>키보드 검색</h2>
            {!loading && <span className="results-count">{page * 20 + keyboards.length}개+ 결과</span>}
          </div>

          {loading && <p className="status-msg">불러오는 중...</p>}
          {error && <p className="status-msg error">{error}</p>}
          {!loading && !error && keyboards.length === 0 && (
            <div className="empty-state">
              <p>🔍</p>
              <p>조건에 맞는 키보드가 없습니다.</p>
              <p>필터를 조정해 보세요.</p>
            </div>
          )}

          <div className="product-grid">
            {keyboards.map((kb) => (
              <ProductCard key={kb.id} keyboard={kb} />
            ))}
          </div>

          <Pagination
            page={page}
            hasPrev={hasPrev}
            hasNext={hasNext}
            onPrev={() => handlePageChange(page - 1)}
            onNext={() => handlePageChange(page + 1)}
          />
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default SearchPage;
