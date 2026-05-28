import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { automobiliPodaci } from '../data/automobili';

function AutoDetalji() {
  const { id } = useParams();
  // Pronalazimo auto na osnovu ID-ja iz URL-a
  const auto = automobiliPodaci.find(a => a.id === parseInt(id));

  // State-ovi za formu za zakazivanje
  const [datumOd, setDatumOd] = useState('');
  const [datumDo, setDatumDo] = useState('');
  const [vreme, setVreme] = useState('12:00');
  const [rezervisano, setRezervisano] = useState(false);

  if (!auto) {
    return (
      <div style={{ padding: '50px', textAlign: 'center' }}>
        <h2>Vozilo nije pronađeno.</h2>
        <Link to="/katalog" style={{ color: '#ff3e3e' }}>Nazad na ponudu</Link>
      </div>
    );
  }

  const handleRezervacija = (e) => {
    e.preventDefault();
    if (!datumOd || !datumDo) {
      alert("Molimo vas izaberite datume.");
      return;
    }
    setRezervisano(true);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px' }}>
      <Link to="/katalog" style={{ color: '#a0a0b0', textDecoration: 'none', marginBottom: '20px', display: 'inline-block' }}>
        &larr; Nazad na katalog ponude
      </Link>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginTop: '10px' }}>
        {/* Leva kolona: Slika i opis */}
        <div style={{ flex: '1.5', minWidth: '320px' }}>
          <img src={auto.slika} alt={`${auto.marka} ${auto.model}`} style={{ width: '100%', borderRadius: '8px', maxHeight: '500px', objectFit: 'cover', border: '1px solid #2a2a35' }} />
          <h2 style={{ marginTop: '25px', fontSize: '28px' }}>{auto.marka} {auto.model}</h2>
          <p style={{ color: '#ff3e3e', fontSize: '24px', fontWeight: 'bold', margin: '10px 0' }}>{auto.cena.toLocaleString('sr-RS')} €</p>
          <p style={{ color: '#a0a0b0', lineHeight: '1.6', fontSize: '16px' }}>{auto.opis}</p>
        </div>

        {/* Desna kolona: Specifikacije i Forma za test vožnju */}
        <div style={{ flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '25px' }}>
          
          {/* Tabela specifikacija */}
          <div style={{ backgroundColor: '#16161a', padding: '20px', borderRadius: '8px', border: '1px solid #2a2a35' }}>
            <h4 style={{ marginBottom: '15px', borderBottom: '1px solid #22222c', paddingBottom: '8px' }}>Tehničke Specifikacije</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '15px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Godište:</span><strong style={{ color: '#fff' }}>{auto.godiste}.</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Verzija:</span><strong style={{ color: '#fff' }}>{auto.verzija}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Snaga motora:</span><strong style={{ color: '#fff' }}>{auto.snaga}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Tip goriva:</span><strong style={{ color: '#fff' }}>{auto.gorivo}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Menjač:</span><strong style={{ color: '#fff' }}>{auto.menjac}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Pogon:</span><strong style={{ color: '#fff' }}>{auto.pogon}</strong></div>
            </div>
          </div>

          {/* Smart Booking Forma iz dizajna */}
          <div style={{ backgroundColor: '#16161a', padding: '25px', borderRadius: '8px', border: '1px solid #ff3e3e' }}>
            <h4 style={{ marginBottom: '5px' }}>Zakaži Test Vožnju</h4>
            <p style={{ fontSize: '13px', color: '#a0a0b0', marginBottom: '20px' }}>Isprobajte vozilo u realnim uslovima</p>

            {rezervisano ? (
              <div style={{ backgroundColor: 'rgba(25, 135, 84, 0.2)', color: '#198754', padding: '15px', borderRadius: '5px', border: '1px solid #198754', textAlign: 'center', fontWeight: '500' }}>
                &uarr; Uspešno ste poslali zahtev za rezervaciju! Naš tim će Vas kontaktirati uskoro.
              </div>
            ) : (
              <form onSubmit={handleRezervacija}>
                <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
                  <div style={{ flex: '1' }}>
                    <label style={{ display: 'block', fontSize: '12px', color: '#a0a0b0', marginBottom: '5px' }}>Datum od</label>
                    <input type="date" value={datumOd} onChange={(e) => setDatumOd(e.target.value)} style={{ width: '100%', padding: '8px', backgroundColor: '#0f0f12', border: '1px solid #2a2a35', borderRadius: '4px', color: '#fff' }} />
                  </div>
                  <div style={{ flex: '1' }}>
                    <label style={{ display: 'block', fontSize: '12px', color: '#a0a0b0', marginBottom: '5px' }}>Datum do</label>
                    <input type="date" value={datumDo} onChange={(e) => setDatumDo(e.target.value)} style={{ width: '100%', padding: '8px', backgroundColor: '#0f0f12', border: '1px solid #2a2a35', borderRadius: '4px', color: '#fff' }} />
                  </div>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '12px', color: '#a0a0b0', marginBottom: '5px' }}>Željeno vreme</label>
                  <select value={vreme} onChange={(e) => setVreme(e.target.value)} style={{ width: '100%', padding: '8px', backgroundColor: '#0f0f12', border: '1px solid #2a2a35', borderRadius: '4px', color: '#fff' }}>
                    <option value="09:00">09:00 h</option>
                    <option value="12:00">12:00 h</option>
                    <option value="15:00">15:00 h</option>
                    <option value="17:00">17:00 h</option>
                  </select>
                </div>

                <button type="submit" style={{ width: '100%', backgroundColor: '#ff3e3e', color: '#fff', border: 'none', padding: '12px', borderRadius: '4px', fontWeight: 'bold', fontSize: '14px', cursor: 'pointer' }}>
                  POTVRDI REZERVACIJU TERMINA
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default AutoDetalji;