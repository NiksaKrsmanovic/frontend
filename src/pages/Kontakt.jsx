import React, { useState } from 'react';

function Kontakt() {
  const [ime, setIme] = useState('');
  const [email, setEmail] = useState('');
  const [poruka, setPoruka] = useState('');
  const [poslato, setPoslato] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!ime || !email || !poruka) {
      alert("Molimo vas popunite sva polja.");
      return;
    }
    setPoslato(true);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px' }}>
      <h2 style={{ fontSize: '28px', marginBottom: '30px', textAlign: 'center' }}>Kontaktirajte Nas</h2>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        {/* Informacije s leva */}
        <div style={{ flex: '1', minWidth: '300px', backgroundColor: '#16161a', padding: '30px', borderRadius: '8px', border: '1px solid #2a2a35', height: 'fit-content' }}>
          <h3 style={{ color: '#ff3e3e', marginBottom: '20px', fontSize: '20px' }}>NK Motors Salon</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', color: '#a0a0b0' }}>
            <p><strong>Adresa:</strong> Bulevar 12. februara br. 100, 18000 Niš, Srbija</p>
            <p><strong>Telefon:</strong> +381 18 123 4567</p>
            <p><strong>Email:</strong> info@nkmotors.rs</p>
            
            <hr style={{ border: '0', borderTop: '1px solid #22222c', margin: '10px 0' }} />
            
            <h4 style={{ color: '#fff', fontSize: '16px', marginBottom: '5px' }}>Radno vreme:</h4>
            <p>Ponedeljak - Petak: 08:00 - 18:00 h</p>
            <p>Subota: 09:00 - 14:00 h</p>
            <p>Nedelja: Zatvoreno</p>
          </div>
        </div>

        {/* Kontakt Forma s desna */}
        <div style={{ flex: '1.5', minWidth: '320px', backgroundColor: '#16161a', padding: '30px', borderRadius: '8px', border: '1px solid #2a2a35' }}>
          <h3 style={{ marginBottom: '20px', fontSize: '20px' }}>Pošaljite nam upit</h3>
          
          {poslato ? (
            <div style={{ backgroundColor: 'rgba(25, 135, 84, 0.2)', color: '#198754', padding: '20px', borderRadius: '5px', border: '1px solid #198754', textAlign: 'center' }}>
              <h4>Poruka je uspešno poslata!</h4>
              <p style={{ margin: 0, fontSize: '14px', marginTop: '5px' }}>Naš prodajni savetnik će vam odgovoriti u najkraćem roku.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '14px', color: '#a0a0b0', marginBottom: '6px' }}>Ime i prezime</label>
                <input type="text" value={ime} onChange={(e) => setIme(e.target.value)} placeholder="Unesite Vaše ime" style={{ width: '100%', padding: '10px', backgroundColor: '#0f0f12', border: '1px solid #2a2a35', borderRadius: '4px', color: '#fff', boxSizing: 'border-box' }} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '14px', color: '#a0a0b0', marginBottom: '6px' }}>E-mail adresa</label>
                <input type="email" value={email} onChange={(e) => setIme(e.target.value)} placeholder="Unesite Vaš e-mail" style={{ width: '100%', padding: '10px', backgroundColor: '#0f0f12', border: '1px solid #2a2a35', borderRadius: '4px', color: '#fff', boxSizing: 'border-box' }} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '14px', color: '#a0a0b0', marginBottom: '6px' }}>Vaša poruka ili pitanje o vozilu</label>
                <textarea rows="5" value={poruka} onChange={(e) => setPoruka(e.target.value)} placeholder="Napišite tekst poruke..." style={{ width: '100%', padding: '10px', backgroundColor: '#0f0f12', border: '1px solid #2a2a35', borderRadius: '4px', color: '#fff', boxSizing: 'border-box', resize: 'vertical' }}></textarea>
              </div>

              <button type="submit" style={{ backgroundColor: '#ff3e3e', color: '#fff', border: 'none', padding: '12px 25px', borderRadius: '4px', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer', alignSelf: 'flex-start', marginTop: '5px' }}>
                POŠALJI PORUKU
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Kontakt;