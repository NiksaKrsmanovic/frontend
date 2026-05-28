import React, { useState } from 'react';
import { Routes, Route, Link, NavLink, useParams } from 'react-router-dom';
import { Container, Nav, Navbar } from 'react-bootstrap';

// ==========================================
// 1. BAZA PODATAKA (6 AUTOMOBILA)
// ==========================================
const automobiliPodaci = [
  {
    id: 1,
    marka: "Audi",
    model: "A8 L",
    verzija: "60 TFSI e Quattro",
    godiste: 2024,
    cena: 105900,
    gorivo: "Hibrid",
    menjac: "Automatski",
    snaga: "460 KS",
    pogon: "Quattro (4x4)",
    slika: "/slike/audi_a8.avif",
    opis: "Produžena verzija (L) najluksuznije Audijeve limuzine, biznis klasa na točkovima sa vrhunskom hibridnom tehnologijom i Quattro pogonom."
  },
  {
    id: 2,
    marka: "BMW",
    model: "X7",
    verzija: "xDrive40i M Sport",
    godiste: 2024,
    cena: 105000,
    gorivo: "Benzin",
    menjac: "Automatski",
    snaga: "381 KS",
    pogon: "xDrive (4x4)",
    slika: "/slike/bmw_x7.avif",
    opis: "Najveći i najluksuzniji BMW SUV model sa tri reda sedišta, moćnim motorom i vrhunskom pojavom na putu."
  },
  {
    id: 3,
    marka: "Tesla",
    model: "Model S",
    verzija: "Plaid",
    godiste: 2024,
    cena: 124000,
    gorivo: "Električni",
    menjac: "Automatski",
    snaga: "1020 KS",
    pogon: "AWD (4x4)",
    slika: "/slike/tesla_s.jpg",
    opis: "Neverovatno ubrzanje od 0 do 100 km/h za samo 2.1 sekundu. Budućnost performansi i električnog pogona."
  },
  {
    id: 4,
    marka: "Audi",
    model: "A3",
    verzija: "35 TDI S-Line",
    godiste: 2023,
    cena: 31500,
    gorivo: "Dizel",
    menjac: "Automatski",
    snaga: "150 KS",
    pogon: "Prednji",
    slika: "/slike/audi_a3.avif",
    opis: "Kompaktan, izuzetno ekonomičan i atraktivan gradski automobil u prepoznatljivom S-Line paketu opreme."
  },
  {
    id: 5,
    marka: "Audi",
    model: "TT",
    verzija: "45 TFSI S-Tronic",
    godiste: 2023,
    cena: 46000,
    gorivo: "Benzin",
    menjac: "Automatski",
    snaga: "245 KS",
    pogon: "Quattro (4x4)",
    slika: "/slike/audi_tt.jpg",
    opis: "Pravi sportski dvosed bezvremenskog dizajna, stvoren za maksimalno uživanje u dinamičnoj vožnji."
  },
  {
    id: 6,
    marka: "Audi",
    model: "A5 Sportback",
    verzija: "45 TFSI Quattro",
    godiste: 2024,
    cena: 54900,
    gorivo: "Benzin",
    menjac: "Automatski",
    snaga: "265 KS",
    pogon: "Quattro (4x4)",
    slika: "/slike/audi_a5.webp",
    opis: "Vrhunski komfor i sportska elegancija u kupe formi sa 5 vrata (Sportback) i legendarnim Quattro pogonom na svim točkovima."
  }
];

// ==========================================
// 2. MODUL REZERVACIJE
// ==========================================
function ModulRezervacija() {
  const [izabraniAuto, setIzabraniAuto] = useState('');
  const [potvrdjeno, setPotvrdjeno] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setPotvrdjeno(true);
  };

  const inputStyle = {
    backgroundColor: '#22222a',
    color: '#ffffff',
    border: '1px solid #3a3a45',
    height: '48px',
    fontSize: '15px'
  };

  return (
    <div className="rounded my-4" style={{ backgroundColor: '#16161a', border: '1px solid #2a2a35', padding: '35px' }}>
      <h4 className="fw-bold mb-4 text-white" style={{ fontSize: '22px', textTransform: 'uppercase', letterSpacing: '1px' }}>
        Zakaži Test Vožnju
      </h4>
      {potvrdjeno ? (
        <div className="alert alert-success py-3 m-0">Zahtev za test vožnju je uspešno poslat! Bićete kontaktirani.</div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="row g-4">
            <div className="col-12 col-sm-6">
              <label className="form-label small fw-bold mb-2" style={{ color: '#d0d0d8' }}>Od</label>
              <input type="date" className="form-control" style={inputStyle} required />
            </div>
            <div className="col-12 col-sm-6">
              <label className="form-label small fw-bold mb-2" style={{ color: '#d0d0d8' }}>Do</label>
              <input type="date" className="form-control" style={inputStyle} required />
            </div>
            <div className="col-12 col-sm-6">
              <label className="form-label small fw-bold mb-2" style={{ color: '#d0d0d8' }}>Vreme</label>
              <input type="time" className="form-control" style={inputStyle} required />
            </div>
            <div className="col-12 col-sm-6">
              <label className="form-label small fw-bold mb-2" style={{ color: '#d0d0d8' }}>Izaberi vozilo</label>
              <select className="form-select" style={inputStyle} value={izabraniAuto} onChange={(e) => setIzabraniAuto(e.target.value)} required>
                <option value="" className="bg-dark">Izaberite model...</option>
                {automobiliPodaci.map(a => <option key={a.id} value={a.id} className="bg-dark text-white">{a.marka} {a.model}</option>)}
              </select>
            </div>
            <div className="col-12 mt-4">
              <button type="submit" className="btn btn-secondary w-100 fw-bold" style={{ backgroundColor: '#a0a0b0', color: '#16161a', border: 'none', height: '54px', fontSize: '16px', letterSpacing: '0.5px' }}>
                POTVRDI REZERVACIJU <span style={{ fontSize: '11px', display: 'block', fontWeight: 'normal', marginTop: '2px' }}>(PRIJAVITE SE DA BISTE ZAKAZALI)</span>
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

// ==========================================
// 3. KONTAKT INFO KOMPONENTA
// ==========================================
function ModulKontaktInfo() {
  return (
    <div className="container py-5">
      <h4 className="fw-bold mb-4 text-white" style={{ fontSize: '18px', textTransform: 'uppercase' }}>Kontakt</h4>
      <div className="row g-4">
        <div className="col-12 col-md-7">
          <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid #2a2a35', height: '320px' }}>
            <iframe 
              title="NK Motors Lokacija"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2902.5023927650383!2d21.873244276629913!3d43.32468777418721!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4755b0a6e87a2a07%3A0xa196947b1cc16bc6!2sBulevar%2012.%20februara%2C%20Ni%C5%A1!5e0!3m2!1ssr!2ars!4v1716912345678!5m2!1ssr!2ars" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
        <div className="col-12 col-md-5">
          <div className="p-4 h-100 rounded text-white" style={{ backgroundColor: '#16161a', border: '1px solid #2a2a35' }}>
            <h5 className="fw-bold mb-3" style={{ fontSize: '18px', color: '#ffffff' }}>Kontakt Info</h5>
            <p className="small mb-3" style={{ color: '#d0d0d8' }}>📍 <strong>Adresa:</strong> Bulevar 12. februara br. 100, 18000 Niš, Srbija</p>
            
            <div className="small mb-3">
              🕒 <strong style={{ color: '#ffffff' }}>Radno vreme:</strong>
              <div className="ps-3 mt-1" style={{ color: '#d0d0d8' }}>Pon - Pet: 08:00 - 18:00</div>
              <div className="ps-3" style={{ color: '#d0d0d8' }}>Sub: 09:00 - 14:00</div>
              <div className="ps-3 fw-bold text-danger">Ned: Zatvoreno</div>
            </div>
            
            <p className="small mb-2" style={{ color: '#d0d0d8' }}>📞 <strong>Telefon:</strong> +381 18 123 4567</p>
            <p className="small mb-2" style={{ color: '#d0d0d8' }}>✉️ <strong>Email:</strong> info@nkmotors.rs</p>
            <p className="small m-0" style={{ color: '#d0d0d8' }}>🌐 <strong>Sajt:</strong> www.nkmotors.rs</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. GLOBALNE KOMPONENTE (HEADER I FOOTER)
// ==========================================
function LocalHeader() {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? '#ff3e3e' : '#ffffff',
    textDecoration: 'none',
    margin: '0 15px',
    fontSize: '16px',
    fontWeight: '500',
    transition: 'color 0.3s'
  });

  return (
    <Navbar expand="lg" style={{ backgroundColor: '#16161a', borderBottom: '1px solid #2a2a35' }} variant="dark" sticky="top">
      <Container fluid style={{ padding: '0 40px' }}>
        <Navbar.Brand as={Link} to="/" style={{ fontWeight: 'bold', fontSize: '22px', color: '#ffffff' }}>
          NK <span style={{ color: '#ff3e3e' }}>MOTORS</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto text-center my-2 my-lg-0">
            <NavLink to="/" style={linkStyle}>Početna</NavLink>
            <NavLink to="/o-nama" style={linkStyle}>O nama</NavLink>
            <NavLink to="/katalog" style={linkStyle}>Ponuda vozila</NavLink>
            <NavLink to="/kontakt" style={linkStyle}>Kontakt</NavLink>
          </Nav>
          <Nav className="ms-auto text-center">
            <button style={{ backgroundColor: '#0d6efd', color: '#ffffff', border: 'none', padding: '8px 20px', borderRadius: '20px', fontWeight: '500' }}>
              Prijavi se
            </button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

function LocalFooter() {
  return (
    <footer style={{ backgroundColor: '#16161a', borderTop: '1px solid #2a2a35', padding: '40px 50px', marginTop: 'auto', color: '#ffffff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <div>
          <h4 style={{ color: '#ffffff', marginBottom: '10px', fontSize: '20px', fontWeight: 'bold' }}>NK MOTORS</h4>
          <p style={{ color: '#d0d0d8', maxWidth: '300px', margin: 0 }}>Svet luksuznih i pouzdanih automobila na jednom mestu.</p>
        </div>
        <div>
          <h4 style={{ color: '#ffffff', marginBottom: '10px', fontSize: '18px', fontWeight: 'bold' }}>Sitemap</h4>
          <div className="d-flex flex-column gap-2">
            <Link to="/o-nama" className="text-decoration-none" style={{ color: '#d0d0d8' }}>O nama</Link>
            <Link to="/katalog" className="text-decoration-none" style={{ color: '#d0d0d8' }}>Ponuda vozila</Link>
            <Link to="/kontakt" className="text-decoration-none" style={{ color: '#d0d0d8' }}>Kontakt</Link>
          </div>
        </div>
      </div>
      <div className="text-center mt-4 pt-3 small" style={{ borderTop: '1px solid #22222c', color: '#a0a0b0' }}>
        © NK MOTORS. Sva prava zadržana.
      </div>
    </footer>
  );
}

// ==========================================
// 5. STRANICE APLIKACIJE
// ==========================================
function LocalHome() {
  const istaknuti = automobiliPodaci.slice(0, 3);

  return (
    <div style={{ backgroundColor: '#0f0f12', minHeight: '80vh' }}>
      {/* HERO BANER */}
      <div className="text-center text-white d-flex align-items-center" style={{ backgroundImage: 'linear-gradient(rgba(15, 15, 18, 0.75), rgba(15, 15, 18, 0.95)), url("/audi.jpg")', backgroundSize: 'cover', backgroundPosition: 'center', height: '50vh', borderBottom: '1px solid #2a2a35' }}>
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">DIGITALNA PONUDA NAŠIH VOZILA</h1>
          <p className="lead mx-auto mb-4" style={{ maxWidth: '650px', color: '#e0e0e0' }}>Istražite našu ponudu i rezervišite termin za test vožnju iz udobnosti doma.</p>
          <div className="d-flex justify-content-center gap-3">
            <Link to="/katalog" className="btn btn-primary btn-lg rounded-pill px-4">POGLEDAJ PONUDU</Link>
            <a href="#zakazi-test" className="btn btn-outline-light btn-lg rounded-pill px-4">ZAKAŽI TEST VOŽNJU</a>
          </div>
        </div>
      </div>

      {/* PONUDA AUTA */}
      <div className="container py-5">
        <h2 className="fw-bold mb-4 text-white" style={{ fontSize: '24px' }}>Izdvajamo iz ponude</h2>
        <div className="row g-4">
          {istaknuti.map((auto) => (
            <div key={auto.id} className="col-12 col-md-4">
              <div className="card h-100 text-white" style={{ backgroundColor: '#16161a', border: '1px solid #2a2a35' }}>
                <img src={auto.slika} className="card-img-top" alt={auto.model} style={{ height: '200px', objectFit: 'cover' }} />
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <h5 className="card-title fw-bold m-0 text-white">{auto.marka} {auto.model}</h5>
                    <p className="small mt-1" style={{ color: '#b0b0c0' }}>{auto.verzija}</p>
                  </div>
                  <div className="d-flex justify-content-between align-items-center pt-3" style={{ borderTop: '1px solid #22222c' }}>
                    <span className="fs-5 fw-bold text-white">{auto.cena.toLocaleString('sr-RS')} €</span>
                    <Link to={`/auto/${auto.id}`} className="btn btn-sm btn-outline-primary rounded-pill px-3">DETALJI</Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* REZERVACIJA TEST VOŽNJE */}
        <div className="mt-5 pt-4" id="zakazi-test">
          <ModulRezervacija />
        </div>
      </div>

      {/* KONTAKT SEKCIJA NA SAMOM DNU */}
      <div style={{ borderTop: '1px solid #2a2a35', backgroundColor: '#111115' }}>
        <ModulKontaktInfo />
      </div>
    </div>
  );
}

function LocalONama() {
  return (
    <div className="container py-5 text-white" style={{ minHeight: '80vh', maxWidth: '800px' }}>
      <h2 className="fw-bold mb-4 text-center">O nama - NK MOTORS</h2>
      <p className="lead" style={{ color: '#d0d0d8', lineHeight: '1.8' }}>
        Dobrodošli u NK MOTORS, vaš pouzdan partner u odabiru i digitalnoj nabavci luksuznih i proverenih motornih vozila. 
        Naš auto salon, sa sedištem u Nišu, postavlja nove standarde u auto-industriji kroz potpunu digitalizaciju korisničkog iskustva.
      </p>
      <p className="mt-3" style={{ color: '#b0b0c0', lineHeight: '1.6' }}>
        Naša misija je jednostavna: transparentnost, brzina i apsolutni kvalitet. Omogućavamo vam da iz udobnosti svog doma pretražite kompletan ažurni lager salona, saznate detaljne tehničke specifikacije za svaki model i jednim klikom zakažete test vožnju u terminu koji vama savršeno odgovara.
      </p>
      <div className="p-4 rounded mt-5" style={{ backgroundColor: '#16161a', border: '1px solid #2a2a35' }}>
        <h4 className="text-primary mb-3">Zašto izabrati nas?</h4>
        <ul style={{ color: '#d0d0d8' }}>
          <li className="mb-2">Pažljivo birana i tehnički proverena premium vozila.</li>
          <li className="mb-2">Legendarni Audi modeli sa Quattro pogonom, moćni BMW SUV-ovi i napredna Tesla električna vozila.</li>
          <li className="mb-2">Brza i profesionalna usluga uz Smart Booking kalendar rezervacija.</li>
        </ul>
      </div>
    </div>
  );
}

function LocalKatalog() {
  const [izabranaMarka, setIzabranaMarka] = useState('Sve');
  const [izabranoGorivo, setIzabranoGorivo] = useState('Sve');
  const [maksCena, setMaksCena] = useState(150000);

  const filtrirani = automobiliPodaci.filter(auto => {
    const mecaMarka = izabranaMarka === 'Sve' || auto.marka === izabranaMarka;
    const mecaGorivo = izabranoGorivo === 'Sve' || auto.gorivo === izabranoGorivo;
    const mecaCena = auto.cena <= maksCena;
    return mecaMarka && mecaGorivo && mecaCena;
  });

  return (
    <div className="container py-5 text-white" style={{ minHeight: '80vh' }}>
      <h2 className="fw-bold mb-4">Katalog vozila</h2>
      
      <div className="p-4 mb-5 row g-3 align-items-end" style={{ backgroundColor: '#16161a', border: '1px solid #2a2a35', borderRadius: '8px' }}>
        <div className="col-12 col-md-4">
          <label className="form-label small mb-2" style={{ color: '#d0d0d8', fontWeight: '500' }}>Marka</label>
          <select className="form-select bg-dark text-white" value={izabranaMarka} onChange={(e) => setIzabranaMarka(e.target.value)} style={{ border: '1px solid #2a2a35' }}>
            <option value="Sve">Sve marke</option>
            <option value="Audi">Audi</option>
            <option value="BMW">BMW</option>
            <option value="Tesla">Tesla</option>
          </select>
        </div>
        <div className="col-12 col-md-4">
          <label className="form-label small mb-2" style={{ color: '#d0d0d8', fontWeight: '500' }}>Tip Goriva</label>
          <select className="form-select bg-dark text-white" value={izabranoGorivo} onChange={(e) => setIzabranoGorivo(e.target.value)} style={{ border: '1px solid #2a2a35' }}>
            <option value="Sve">Sva goriva</option>
            <option value="Benzin">Benzin</option>
            <option value="Dizel">Dizel</option>
            <option value="Hibrid">Hibrid</option>
            <option value="Električni">Električni</option>
          </select>
        </div>
        <div className="col-12 col-md-4">
          <div className="d-flex justify-content-between mb-2">
            <label className="form-label small m-0" style={{ color: '#d0d0d8', fontWeight: '500' }}>CENA</label>
            <span className="small fw-bold" style={{ color: '#ff3e3e' }}>Maks: {maksCena.toLocaleString()} €</span>
          </div>
          <input type="range" className="form-range" min="30000" max="150000" step="5000" value={maksCena} onChange={(e) => setMaksCena(Number(e.target.value))} style={{ accentColor: '#ff3e3e' }} />
        </div>
      </div>
      
      <div className="row g-4">
        {filtrirani.map(auto => (
          <div key={auto.id} className="col-12 col-md-4">
            <div className="card h-100 text-white" style={{ backgroundColor: '#16161a', border: '1px solid #2a2a35' }}>
              <img src={auto.slika} className="card-img-top" alt={auto.model} style={{ height: '180px', objectFit: 'cover' }} />
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h5 className="card-title fw-bold text-white m-0">{auto.marka} {auto.model}</h5>
                  <p style={{ color: '#ff3e3e', fontSize: '13px', marginTop: '2px', fontWeight: '500' }}>{auto.verzija}</p>
                  
                  <div className="row my-3 small g-2" style={{ color: '#b0b0c0', borderTop: '1px solid #22222c', paddingTop: '10px' }}>
                    <div className="col-6">Godina: <strong className="text-white">{auto.godiste}</strong></div>
                    <div className="col-6">Gorivo: <strong className="text-white">{auto.gorivo}</strong></div>
                    <div className="col-6">Snaga: <strong className="text-white">{auto.snaga}</strong></div>
                    <div className="col-6">Pogon: <strong className="text-white">{auto.pogon}</strong></div>
                  </div>
                </div>
                
                <div className="pt-2" style={{ borderTop: '1px solid #22222c' }}>
                  <div className="fw-bold fs-5 text-white mb-2">{auto.cena.toLocaleString('sr-RS')} €</div>
                  <Link to={`/auto/${auto.id}`} className="btn btn-sm btn-outline-primary w-100" style={{ borderRadius: '4px', fontWeight: '500' }}>
                    POGLEDAJ DETALJE
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LocalAutoDetalji() {
  const { id } = useParams();
  const auto = automobiliPodaci.find(a => a.id === parseInt(id));

  if (!auto) return <div className="container py-5 text-white">Vozilo nije pronađeno.</div>;

  return (
    <div className="container py-5 text-white" style={{ minHeight: '80vh' }}>
      <div className="row g-5">
        <div className="col-12 col-md-6">
          <img src={auto.slika} alt={auto.model} className="img-fluid rounded" style={{ border: '1px solid #2a2a35', width: '100%', maxHeight: '400px', objectFit: 'cover' }} />
          <h2 className="mt-4 fw-bold text-white">{auto.marka} {auto.model}</h2>
          <p style={{ color: '#e0e0e0', lineHeight: '1.6' }}>{auto.opis}</p>
        </div>
        <div className="col-12 col-md-6">
          <div className="p-4 rounded mb-4" style={{ backgroundColor: '#16161a', border: '1px solid #2a2a35' }}>
            <h4>Tehnički podaci</h4>
            <p className="mb-2">Godište: <strong className="text-white">{auto.godiste}.</strong></p>
            <p className="mb-2">Snaga: <strong className="text-white">{auto.snaga}</strong></p>
            <p className="mb-2">Gorivo: <strong className="text-white">{auto.gorivo}</strong></p>
            <p className="mb-2">Menjač: <strong className="text-white">{auto.menjac}</strong></p>
            <p className="mb-2">Pogon: <strong className="text-white">{auto.pogon}</strong></p>
            <p className="m-0 mt-3">Cena: <strong className="text-primary fs-4">{auto.cena.toLocaleString()} €</strong></p>
          </div>
          <ModulRezervacija />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div style={{ backgroundColor: '#0f0f12', color: '#ffffff', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <LocalHeader />
      <main style={{ flex: '1' }}>
        <Routes>
          <Route path="/" element={<LocalHome />} />
          <Route path="/o-nama" element={<LocalONama />} />
          <Route path="/katalog" element={<LocalKatalog />} />
          <Route path="/auto/:id" element={<LocalAutoDetalji />} />
          <Route path="/kontakt" element={<ModulKontaktInfo />} />
        </Routes>
      </main>
      <LocalFooter />
    </div>
  );
}

export default App;