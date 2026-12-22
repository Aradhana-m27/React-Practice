import React from 'react';

function FunctionClick() {
  function clickHandler() {
    console.log('Yay! Function button got booped!');
  }

  return (
    <div style={{ margin: '18px' }}>
      <button
        onClick={clickHandler}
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
        Click  ✨
      </button>
    </div>
  );
}

export default FunctionClick;