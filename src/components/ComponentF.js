import React, { Component } from 'react';
import UserContext from './userContext';

class ComponentF extends Component {
  static contextType = UserContext;

  render() {
    return (
      <div
        style={{
          margin: '28px auto',
          padding: '20px 24px',
          maxWidth: '380px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, #16122b 0%, #2a1442 100%)',
          border: '2px solid #00f5d4',
          boxShadow: '0 0 18px rgba(0, 245, 212, 0.3), 5px 5px 0px #ff2a85',
          color: '#f8fafc',
          fontFamily: '"Space Grotesk", "Poppins", sans-serif',
          fontSize: '19px',
          fontWeight: '700',
        }}
      >
        Hello <span style={{ color: '#00f5d4' }}>{this.context}</span> ⚡
      </div>
    );
  }
}

export default ComponentF;