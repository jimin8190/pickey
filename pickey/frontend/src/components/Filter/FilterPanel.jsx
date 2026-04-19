import './FilterPanel.css';

const SWITCH_OPTIONS = [
  { value: '', label: '전체' },
  { value: 'linear', label: '리니어' },
  { value: 'tactile', label: '택타일' },
  { value: 'clicky', label: '클릭' },
  { value: 'topre', label: '무접점' },
];

const NOISE_OPTIONS = [
  { value: '', label: '전체' },
  { value: 'quiet', label: '조용함' },
  { value: 'medium', label: '보통' },
  { value: 'loud', label: '시끄러움' },
];

const FORM_OPTIONS = [
  { value: '', label: '전체' },
  { value: 'full', label: '풀배열' },
  { value: 'tkl', label: '텐키리스' },
  { value: '75', label: '75%' },
  { value: '65', label: '65%' },
  { value: '60', label: '60%' },
];

const CONN_OPTIONS = [
  { value: '', label: '전체' },
  { value: 'wired', label: '유선' },
  { value: 'wireless', label: '무선' },
];

function FilterGroup({ label, options, value, onChange }) {
  return (
    <div className="filter-group">
      <p className="filter-label">{label}</p>
      <div className="filter-options">
        {options.map((opt) => (
          <button
            key={opt.value}
            className={`filter-btn${value === opt.value ? ' active' : ''}`}
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function FilterPanel({ filters, onChange }) {
  const { switchType, noiseLevel, formFactor, connectionType } = filters;

  const update = (key) => (val) => onChange({ ...filters, [key]: val || null });

  const handlePriceChange = (field, rawValue) => {
    if (rawValue === '') {
      onChange({ ...filters, [field]: null });
      return;
    }
    if (!/^\d+$/.test(rawValue)) {
      alert('숫자만 입력해야합니다.');
      onChange({ ...filters, [field]: null });
      return;
    }
    onChange({ ...filters, [field]: Number(rawValue) });
  };

  const handlePriceBlur = () => {
    const { priceMin, priceMax } = filters;
    if (priceMin != null && priceMax != null && priceMin > priceMax) {
      alert('최소 가격이 최대 가격보다 클 수 없습니다.');
      onChange({ ...filters, priceMin: null, priceMax: null });
    }
  };

  return (
    <aside className="filter-panel">
      <h3>필터</h3>
      <FilterGroup label="스위치 종류" options={SWITCH_OPTIONS} value={switchType || ''} onChange={update('switchType')} />
      <FilterGroup label="타이핑 소음" options={NOISE_OPTIONS} value={noiseLevel || ''} onChange={update('noiseLevel')} />
      <FilterGroup label="폼팩터" options={FORM_OPTIONS} value={formFactor || ''} onChange={update('formFactor')} />
      <FilterGroup label="연결 방식" options={CONN_OPTIONS} value={connectionType || ''} onChange={update('connectionType')} />

      <div className="filter-group">
        <p className="filter-label">가격대</p>
        <div className="price-range">
          <input
            type="text"
            placeholder="최소"
            value={filters.priceMin ?? ''}
            onChange={(e) => handlePriceChange('priceMin', e.target.value)}
            onBlur={handlePriceBlur}
          />
          <span>~</span>
          <input
            type="text"
            placeholder="최대"
            value={filters.priceMax ?? ''}
            onChange={(e) => handlePriceChange('priceMax', e.target.value)}
            onBlur={handlePriceBlur}
          />
        </div>
      </div>

      <button className="reset-btn" onClick={() => onChange({ switchType: null, noiseLevel: null, formFactor: null, connectionType: null, priceMin: null, priceMax: null })}>
        필터 초기화
      </button>
    </aside>
  );
}

export default FilterPanel;
