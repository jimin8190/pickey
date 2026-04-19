import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header/Header';
import './InfoWritePage.css';

const SWITCH_OPTIONS = ['클릭', '넌클릭', '리니어', '무접점'];

function InfoWritePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    subtitle: '',
    bannerColor: '#2b7eb3',
    switchType: '',
    content: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user || !user.isAdmin) navigate('/login');
  }, [user, navigate]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { alert('제목을 입력하세요.'); return; }
    if (!form.content.trim()) { alert('내용을 입력하세요.'); return; }

    setSubmitting(true);
    const res = await fetch('/api/admin/info', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${user.sessionToken}`,
      },
      body: JSON.stringify(form),
    });
    setSubmitting(false);

    if (!res.ok) { alert('저장에 실패했습니다.'); return; }
    navigate('/admin');
  };

  return (
    <>
      <Header />
      <div className="write-page">
        <h2 className="write-title">How to Pick 글 작성</h2>
        <form className="write-form" onSubmit={handleSubmit}>
          <label>제목 *
            <input name="title" value={form.title} onChange={handleChange} placeholder="예: 클릭 스위치를 선택하는 법" />
          </label>

          <label>부제목
            <input name="subtitle" value={form.subtitle} onChange={handleChange} placeholder="짧은 설명 (선택)" />
          </label>

          <label>배너 색상
            <div className="write-color-row">
              <input type="color" name="bannerColor" value={form.bannerColor} onChange={handleChange} />
              <span>{form.bannerColor}</span>
            </div>
          </label>

          <label>관련 스위치 종류 (연관 제품 조회에 사용)
            <select name="switchType" value={form.switchType} onChange={handleChange}>
              <option value="">없음</option>
              {SWITCH_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>

          <label>내용 *
            <textarea name="content" value={form.content} onChange={handleChange} rows={14} placeholder="마크다운 또는 일반 텍스트로 작성하세요." />
          </label>

          <div className="write-actions">
            <button type="button" className="write-cancel" onClick={() => navigate('/admin')}>취소</button>
            <button type="submit" className="write-submit" disabled={submitting}>
              {submitting ? '저장 중...' : '게시'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default InfoWritePage;
