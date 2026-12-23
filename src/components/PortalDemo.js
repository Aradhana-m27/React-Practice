import React from 'react';
import ReactDOM from 'react-dom';

function PortalDemo() {
  return ReactDOM.createPortal(
    <div
      style={{
        margin: '32px auto',
        padding: '22px 26px',
        maxWidth: '370px',
        borderRadius: '24px',
        background: 'linear-gradient(145deg, #f5f1ff 0%, #fff8e7 100%)',
        border: '2px solid #d5c7f7',
        boxShadow: '0 10px 24px rgba(108, 86, 166, 0.14)',
        color: '#483870',
        fontFamily: '"Quicksand", "Nunito", sans-serif',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          display: 'inline-block',
          padding: '4px 12px',
          marginBottom: '10px',
          borderRadius: '999px',
          backgroundColor: '#ffe7a3',
          color: '#7a5800',
          fontSize: '12px',
          fontWeight: '700',
          letterSpacing: '0.5px',
        }}
      >
        🍯 PORTAL MOUNTED
      </div>
      <div style={{ fontSize: '21px', fontWeight: '700' }}>
        Portals Demo 💜
      </div>
      <div
        style={{
          marginTop: '6px',
          fontSize: '13px',
          color: '#77689e',
        }}
      >
        lives inside #portal-root, not #root
      </div>
    </div>,
    document.getElementById('portal-root')
  );
}

export default PortalDemo;