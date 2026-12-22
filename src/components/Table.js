import React from 'react';
import Columns from './Columns';

function Table() {
  return (
    <table
      style={{
        margin: '24px auto',
        padding: '12px 20px',
        borderRadius: '18px',
        backgroundColor: '#fff5f8',
        border: '2px solid #ffc2d4',
        color: '#7a294b',
        fontSize: '20px',
      }}
    >
      <tbody>
        <tr>
          <Columns />
        </tr>
      </tbody>
    </table>
  );
}

export default Table;