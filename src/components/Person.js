import React from 'react';

function Person({ person }) {
  return (
    <div
      style={{
        margin: '12px auto',
        padding: '12px 18px',
        maxWidth: '420px',
        borderRadius: '18px',
        backgroundColor: '#ffe6ef',
        color: '#7a294b',
        fontSize: '20px',
      }}
    >
      I am {person.name} ✨ I am {person.age} years old &amp; I know {person.skill}.
    </div>
  );
}

export default Person;