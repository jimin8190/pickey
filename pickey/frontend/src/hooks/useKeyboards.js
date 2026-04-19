import { useState, useEffect } from 'react';

const PAGE_SIZE = 20;

function buildUrl(query, switchType, noiseLevel, priceMin, priceMax, formFactor, connectionType, page) {
  const hasFilter = query || switchType || noiseLevel || priceMin != null || priceMax != null || formFactor || connectionType;
  const base = hasFilter ? '/api/keyboards/search' : '/api/keyboards';
  const params = new URLSearchParams();
  if (query) params.set('query', query);
  if (switchType) params.set('switchType', switchType);
  if (noiseLevel) params.set('noiseLevel', noiseLevel);
  if (priceMin != null) params.set('priceMin', priceMin);
  if (priceMax != null) params.set('priceMax', priceMax);
  if (formFactor) params.set('formFactor', formFactor);
  if (connectionType) params.set('connectionType', connectionType);
  params.set('page', page);
  params.set('size', PAGE_SIZE);
  return `${base}?${params.toString()}`;
}

function useKeyboards({ query, switchType, noiseLevel, priceMin, priceMax, formFactor, connectionType } = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);

  // 필터/검색어 바뀌면 페이지 리셋
  useEffect(() => {
    setPage(0);
  }, [query, switchType, noiseLevel, priceMin, priceMax, formFactor, connectionType]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    const url = buildUrl(query, switchType, noiseLevel, priceMin, priceMax, formFactor, connectionType, page);

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`서버 오류: ${res.status}`);
        return res.json();
      })
      .then((json) => setData(json))
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError('데이터를 불러오는 중 오류가 발생했습니다.');
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [query, switchType, noiseLevel, priceMin, priceMax, formFactor, connectionType, page]);

  const hasNext = data.length === PAGE_SIZE;
  const hasPrev = page > 0;

  return { data, loading, error, page, setPage, hasNext, hasPrev };
}

export default useKeyboards;
