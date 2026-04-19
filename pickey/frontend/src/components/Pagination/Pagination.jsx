import './Pagination.css';

function Pagination({ page, hasPrev, hasNext, onPrev, onNext }) {
  if (!hasPrev && !hasNext) return null;

  return (
    <div className="pagination">
      <button className="page-btn" onClick={onPrev} disabled={!hasPrev}>
        ← 이전
      </button>
      <span className="page-num">{page + 1} 페이지</span>
      <button className="page-btn" onClick={onNext} disabled={!hasNext}>
        다음 →
      </button>
    </div>
  );
}

export default Pagination;
