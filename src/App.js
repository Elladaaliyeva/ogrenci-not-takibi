import { useState } from 'react';

function App() {
  const [ogrenciler, setOgrenciler] = useState([
    { id: 1, ad: 'Ayşe Kaya', no: '2024001', ders: 'Matematik', not: 88 },
    { id: 2, ad: 'Mehmet Demir', no: '2024002', ders: 'Fizik', not: 72 },
  ]);

  const [form, setForm] = useState({ ad: '', no: '', ders: '', not: '' });
  const [duzenle, setDuzenle] = useState(null);
  const [aramaMetni, setAramaMetni] = useState('');

  const harfNot = (n) => {
    if (n >= 90) return 'AA';
    if (n >= 85) return 'BA';
    if (n >= 80) return 'BB';
    if (n >= 75) return 'CB';
    if (n >= 70) return 'CC';
    if (n >= 60) return 'DC';
    if (n >= 50) return 'DD';
    return 'FF';
  };

  const ekle = () => {
    if (!form.ad || !form.no || !form.ders || !form.not) {
      alert('Lütfen tüm alanları doldurun!');
      return;
    }
    const yeni = { id: Date.now(), ...form, not: parseInt(form.not) };
    setOgrenciler([...ogrenciler, yeni]);
    setForm({ ad: '', no: '', ders: '', not: '' });
  };

  const sil = (id) => {
    if (window.confirm('Silmek istediğinize emin misiniz?')) {
      setOgrenciler(ogrenciler.filter((o) => o.id !== id));
    }
  };

  const duzenleAc = (o) => {
    setDuzenle({ ...o });
  };

  const kaydet = () => {
    setOgrenciler(ogrenciler.map((o) =>
      o.id === duzenle.id ? { ...duzenle, not: parseInt(duzenle.not) } : o
    ));
    setDuzenle(null);
  };

  const filtrelenmis = ogrenciler.filter((o) =>
    o.ad.toLowerCase().includes(aramaMetni.toLowerCase()) ||
    o.ders.toLowerCase().includes(aramaMetni.toLowerCase())
  );

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: 800, margin: '0 auto', padding: 20 }}>
      <h1 style={{ fontSize: 24, marginBottom: 20 }}>🎓 Öğrenci Not Takibi</h1>

      {/* EKLEME FORMU */}
      <div style={{ background: '#f5f5f5', padding: 16, borderRadius: 8, marginBottom: 20 }}>
        <h2 style={{ fontSize: 18, marginBottom: 12 }}>Yeni Öğrenci Ekle</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <input placeholder="Ad Soyad" value={form.ad}
            onChange={(e) => setForm({ ...form, ad: e.target.value })}
            style={inputStyle} />
          <input placeholder="Öğrenci No" value={form.no}
            onChange={(e) => setForm({ ...form, no: e.target.value })}
            style={inputStyle} />
          <input placeholder="Ders" value={form.ders}
            onChange={(e) => setForm({ ...form, ders: e.target.value })}
            style={inputStyle} />
          <input placeholder="Not (0-100)" type="number" value={form.not}
            onChange={(e) => setForm({ ...form, not: e.target.value })}
            style={inputStyle} />
        </div>
        <button onClick={ekle} style={btnStyle}>+ Ekle</button>
      </div>

      {/* ARAMA */}
      <input placeholder="Öğrenci veya ders ara..."
        value={aramaMetni}
        onChange={(e) => setAramaMetni(e.target.value)}
        style={{ ...inputStyle, width: '100%', marginBottom: 16 }} />

      {/* TABLO */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#eee' }}>
            <th style={thStyle}>Ad Soyad</th>
            <th style={thStyle}>No</th>
            <th style={thStyle}>Ders</th>
            <th style={thStyle}>Not</th>
            <th style={thStyle}>Harf</th>
            <th style={thStyle}>İşlem</th>
          </tr>
        </thead>
        <tbody>
          {filtrelenmis.map((o) => (
            <tr key={o.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={tdStyle}>{o.ad}</td>
              <td style={tdStyle}>{o.no}</td>
              <td style={tdStyle}>{o.ders}</td>
              <td style={tdStyle}>{o.not}</td>
              <td style={tdStyle}><b>{harfNot(o.not)}</b></td>
              <td style={tdStyle}>
                <button onClick={() => duzenleAc(o)}
                  style={{ ...btnStyle, background: '#2196F3', marginRight: 6 }}>✏️</button>
                <button onClick={() => sil(o.id)}
                  style={{ ...btnStyle, background: '#f44336' }}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* GÜNCELLEME MODALI */}
      {duzenle && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', padding: 24, borderRadius: 8, width: 320 }}>
            <h2 style={{ marginBottom: 12 }}>Notu Güncelle</h2>
            <input value={duzenle.ad} onChange={(e) => setDuzenle({ ...duzenle, ad: e.target.value })} style={{ ...inputStyle, width: '100%', marginBottom: 8 }} />
            <input value={duzenle.no} onChange={(e) => setDuzenle({ ...duzenle, no: e.target.value })} style={{ ...inputStyle, width: '100%', marginBottom: 8 }} />
            <input value={duzenle.ders} onChange={(e) => setDuzenle({ ...duzenle, ders: e.target.value })} style={{ ...inputStyle, width: '100%', marginBottom: 8 }} />
            <input type="number" value={duzenle.not} onChange={(e) => setDuzenle({ ...duzenle, not: e.target.value })} style={{ ...inputStyle, width: '100%', marginBottom: 12 }} />
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={kaydet} style={btnStyle}>💾 Kaydet</button>
              <button onClick={() => setDuzenle(null)} style={{ ...btnStyle, background: '#999' }}>İptal</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const inputStyle = { padding: '8px 10px', borderRadius: 6, border: '1px solid #ccc', fontSize: 14 };
const btnStyle = { padding: '8px 16px', background: '#4CAF50', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: 14 };
const thStyle = { padding: '10px 12px', textAlign: 'left', fontWeight: 600 };
const tdStyle = { padding: '10px 12px' };

export default App;