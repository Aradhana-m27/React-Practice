import React from 'react';

function Hero({ heroName }) {
  if (heroName === 'Joker') {
    throw new Error('Not a hero!');
  }

  const isSpidey = heroName === 'Spider-Man';

  return (
    <div
      style={{
        margin: '12px auto',
        padding: '14px 18px',
        maxWidth: '360px',
        borderRadius: '16px',
        background: isSpidey
          ? 'linear-gradient(135deg, #1b0b2e 0%, #7f1d1d 55%, #1d4ed8 100%)'
          : 'linear-gradient(135deg, #141326 0%, #2b184d 100%)',
        border: isSpidey ? '2px solid #00f5d4' : '2px solid #ff2a85',
        boxShadow: isSpidey
          ? '0 0 18px rgba(0, 245, 212, 0.35), 5px 5px 0px #ff1e56'
          : '0 0 14px rgba(255, 42, 133, 0.25), 4px 4px 0px #2563eb',
        color: '#f8fafc',
        fontFamily: '"Space Grotesk", "Poppins", sans-serif',
        fontWeight: '700',
        letterSpacing: '0.5px',
      }}
    >
      {isSpidey ? '🕸️ Spider-Man' : `⚡ ${heroName}`}
    </div>
  );
}

export default Hero;