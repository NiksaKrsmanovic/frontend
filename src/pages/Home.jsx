import React from 'react';
import { Link } from 'react-router-dom';
import { automobiliPodaci } from '../data/automobili';

function Home() {
  const istaknutiAutomobili = automobiliPodaci.slice(0, 3);

  return (
    <div style={{ backgroundColor: '#0f0f12', minHeight: '100vh' }}>
      <div 
        className="text-center text-white d-flex align-items-center"
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 15, 18, 0.75), rgba(15, 15, 18, 0.95)), url("https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1600")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '60vh',
          borderBottom: '1px solid #2a2a35'
        }}
      >
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">DIGITALNA PONUDA NAŠIH VOZILA</h1>
          <p className="lead mx-auto mb-4" style={{ maxWidth: '650px', color: '#a0a0b0' }}>
            Istražite našu ponudu i rezervišite termin za test vožnju iz udobnosti doma.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Link to="/katalog" className="btn btn-primary btn-lg rounded-pill px-4">POGLEDAJ PONUDU</Link>
            <Link to="/katalog" className="btn btn-outline-light btn-lg rounded-pill px-4">ZAKAŽI TEST VOŽNJU</Link>
          </div>
        </div>
      </div>

      <div className="container py-5">
        <h2 className="fw-bold mb-4" style={{ fontSize: '24px' }}>
          Izdvajamo iz <span style={{ color: '#ff3e3e' }}>ponude</span>
        </h2>
        <div className="row g-4">
          {istaknutiAutomobili.map((auto) => (
            <div key={auto.id} className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 text-white" style={{ backgroundColor: '#16161a', border: '1px solid #2a2a35' }}>
                <img src={auto.slika} className="card-img-top" alt={auto.model} style={{ height: '200px', objectFit: 'cover' }} />
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="badge" style={{ backgroundColor: '#2a2a35', color: '#ff3e3e' }}>{auto.godiste}. god</span>
                    </div>
                    <h5 className="card-title fw-bold">{auto.marka} {auto.model}</h5>
                  </div>
                  <div className="d-flex justify-content-between align-items-center pt-3" style={{ borderTop: '1px solid #22222c' }}>
                    <span className="fs-5 fw-bold">{auto.cena.toLocaleString('sr-RS')} €</span>
                    <Link to={`/auto/${auto.id}`} className="btn btn-sm btn-outline-primary rounded-pill">DETALJI</Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;