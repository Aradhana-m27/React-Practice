import React, { Component } from 'react';

class User extends Component {
  render() {
    return (
      <div
        style={{
          margin: '16px auto',
          padding: '16px 22px',
          maxWidth: '360px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, #1b0b2e 0%, #3b145c 100%)',
          border: '2px solid #a855f7',
          boxShadow: '0 0 16px rgba(168, 85, 247, 0.3), 5px 5px 0px #00f5d4',
          color: '#f3e8ff',
          fontFamily: '"Space Grotesk", "Poppins", sans-serif',
          fontWeight: '600',
        }}
      >
        {this.props.render(true)}
      </div>
    );
  }
}

export default User;