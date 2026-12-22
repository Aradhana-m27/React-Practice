import React from 'react';

function ChildComponent(props) {
  return (
    <div>
      <button
        onClick={() => props.greetHandler('child')}
        style={{
          fontSize: '18px',
          padding: '10px 22px',
          borderRadius: '999px',
          border: '2px solid #ff9ebb',
          backgroundColor: '#ffe6ef',
          color: '#7a294b',
          cursor: 'pointer',
        }}
      >
        Greet Parent 💕
      </button>
    </div>
  );
}

export default ChildComponent;