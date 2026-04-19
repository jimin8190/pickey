import './BannerSlider.css';

const banners = [
  { id: 1, className: 'card-1', label: '심리테스트', title: '나만의 채소 키우기' },
  { id: 2, className: 'card-2', title: '키보드 스위치\n어디까지 알고 있니?', desc: '(예: 리니어, 택타일, 클릭, 무접점 등)' },
  { id: 3, className: 'card-3', title: '나에게 맞는\n키압 추천', desc: '(리니어, 택타일, 클릭 등 상세 가이드)' },
];

function BannerSlider() {
  return (
    <section className="banner-section">
      {banners.map((b) => (
        <div key={b.id} className={`banner-card ${b.className}`}>
          {b.label && <p className="banner-label">{b.label}</p>}
          <h3>{b.title.split('\n').map((line, i) => <span key={i}>{line}<br /></span>)}</h3>
          {b.desc && <p>{b.desc}</p>}
        </div>
      ))}
    </section>
  );
}

export default BannerSlider;
