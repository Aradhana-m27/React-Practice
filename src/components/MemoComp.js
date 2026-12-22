import React from 'react';

function MemoComp({ name }) {
  console.log('Rendering MemoComp ✨');
  return (
    <div
      style={{
        margin: '12px auto',
        padding: '12px 18px',
        maxWidth: '340px',
        borderRadius: '18px',
        backgroundColor: '#ffe6ef',
        border: '2px solid #ff9ebb',
        color: '#7a294b',
        fontSize: '18px',
      }}
    >
      MemoComp 💕 — {name}
    </div>
  );
}

export default React.memo(MemoComp);