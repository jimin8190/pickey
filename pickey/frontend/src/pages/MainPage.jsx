import Header from '../components/Header/Header';
import Hero from '../components/Hero/Hero';
import BannerSlider from '../components/Banner/BannerSlider';
import HotKeyword from '../components/HotKeyword/HotKeyword';
import ProductCard from '../components/ProductCard/ProductCard';
import Pagination from '../components/Pagination/Pagination';
import Footer from '../components/Footer/Footer';
import useKeyboards from '../hooks/useKeyboards';
import './MainPage.css';

function MainPage() {
  const { data: keyboards, loading, error, page, setPage, hasNext, hasPrev } = useKeyboards();

  const handlePageChange = (next) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="main-page">
      <Header />
      <main>
        <Hero />
        <BannerSlider />
        <HotKeyword />

        <section className="product-section">
          <div className="product-header">
            <h2>전체 키보드</h2>
          </div>

          {loading && <p className="status-msg">불러오는 중...</p>}
          {error && <p className="status-msg error">{error}</p>}
          {!loading && !error && keyboards.length === 0 && (
            <p className="status-msg">상품이 없습니다.</p>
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
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default MainPage;
