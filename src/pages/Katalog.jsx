import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { automobiliPodaci } from '../data/automobili';

function Katalog() {
  const [izabranaMarka, setIzabranaMarka] = useState('Sve');
  const [izabraniModel, setIzabraniModel] = useState('Sve');
  const [izabranoGorivo, setIzabranoGorivo] = useState('Sve');
  const [maksCena, setMaksCena] = useState(150000);

  const filtriraniAutomobili = automobiliPodaci.filter(auto => {
    const mecaMarka = izabranaMarka === 'Sve' || auto.marka === izabranaMarka;
    const mecaModel = izabraniModel === 'Sve' || auto.model === izabraniModel;
    const mecaGorivo = izabranoGorivo === 'Sve' || auto.gorivo === izabranoGorivo;
    const mecaCena = auto.cena <= maksCena;
    return mecaMarka && mecaModel && mecaGorivo && mecaCena;
  });

  return (
    <div className="container py-5" style={{ minHeight: '100vh' }}>
      <h2 className="fw-bold mb-4">Katalog vozila</h2>
      <div className="p-4 mb-5 text-white row g-3 align-items-end" style={{ backgroundColor: '#16161a', border: '1px solid #2a2a35', borderRadius: '8px' }}>
        <div className="col-12 col-md-3">
          <select className="form-select text-white" value={izabranaMarka} onChange={(e) => { setIzabranaMarka(e.target.value); setIzabraniModel('Sve'); }} style={{ backgroundColor: '#0f0f12', border: '1px solid #2a2a35' }}>
            <option value="Sve">Sve marke</option>
            <option value="Audi">Audi</option>
            <option value="BMW">BMW</option>
            <option value="Tesla">Tesla</option>
          </select>
        </div>
        <div className="col-12 col-md-3">
          <select className="form-select text-white" value={izabraniModel} onChange={(e) => setIzabraniModel(e.target.value)} style={{ backgroundColor: '#0f0f12', border: '1px solid #2a2a35' }}>
            <option value="Sve">Svi modeli</option>
            {izabranaMarka === 'Audi' && (
              <>
                <option value="A5 Sportback">A5 Sportback</option>
                <option value="A3">A3</option>
                <option value="TT">TT</option>
                <option value="A8 L">A8 L</option>
              </>
            )}
            {izabranaMarka === 'BMW' && <option value="X7">X7</option>}
            {izabranaMarka === 'Tesla' && <option value="Model S">Model S</option>}
          </select>
        </div>
        <div className="col-12 col-md-3">
          <select className="form-select text-white" value={izabranoGorivo} onChange={(e) => setIzabranoGorivo(e.target.value)} style={{ backgroundColor: '#0f0f12', border: '1px solid #2a2a35' }}>
            <option value="Sve">Sva goriva</option>
            <option value="Benzin">Benzin</option>
            <option value="Dizel">Dizel</option>
            <option value="Električni">Električni</option>
          </select>
        </div>
        <div className="col-12 col-md-3">
          <input type="range" className="form-range" min="20000" max="150000" step="5000" value={maksCena} onChange={(e) => setMaksCena(Number(e.target.value))} />
        </div>
      </div>

      <div className="row g-4">
        {filtriraniAutomobili.map((auto) => (
          <div key={auto.id} className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 text-white" style={{ backgroundColor: '#16161a', border: '1px solid #2a2a35' }}>
              <img src={auto.slika} className="card-img-top" alt={auto.model} style={{ height: '180px', objectFit: 'cover' }} />
              <div className="card-body">
                <h5 className="card-title fw-bold">{auto.marka} {auto.model}</h5>
                <div className="fw-bold text-primary my-2">{auto.cena.toLocaleString('sr-RS')} €</div>
                <div className="d-flex gap-2 mt-3">
                  <Link to={`/auto/${auto.id}`} className="btn btn-sm btn-light w-50">DETALJI</Link>
                  <Link to={`/auto/${auto.id}`} className="btn btn-sm btn-primary w-50">REZERVIŠI</Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Katalog;