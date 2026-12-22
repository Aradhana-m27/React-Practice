import React from 'react';

const FRInput = React.forwardRef((props, ref) => {
  return (
    <div>
      <input
        type="text"
        ref={ref}
        placeholder="Forwarded ref focuses me ✨"
        style={{
          padding: '10px 14px',
          fontSize: '16px',
          borderRadius: '12px',
          border: '2px solid #ff9ebb',
          width: '100%',
          boxSizing: 'border-box',
        }}
      />
    </div>
  );
});

export default FRInput;