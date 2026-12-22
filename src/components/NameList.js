import React from 'react';

function NameList() {
  const names = ['Ara', 'Ayisha', 'Diana', 'Ara'];
  const nameList = names.map((name, index) => (
    <h2
      key={index}
      style={{
        margin: '10px auto',
        padding: '10px 18px',
        maxWidth: '320px',
        borderRadius: '16px',
        backgroundColor: '#ffe6ef',
        color: '#7a294b',
      }}
    >
      {index} ✨ {name}
    </h2>
  ));

  return <div style={{ margin: '24px' }}>{nameList}</div>;
}

export default NameList;