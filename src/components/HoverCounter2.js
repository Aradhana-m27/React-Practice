import React, { Component } from 'react';

class HoverCounter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  incrementCount = () => {
    this.setState((prevState) => {
      return { count: prevState.count + 1 };
    });
  };

  render() {
    const { count } = this.state;
    return (
      <div
        style={{
          margin: '16px auto',
          padding: '18px 22px',
          maxWidth: '360px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, #0d1b2a 0%, #1d3557 100%)',
          border: '2px solid #00f5d4',
          boxShadow: '0 0 16px rgba(0, 245, 212, 0.28), 5px 5px 0px #ff2a85',
          color: '#f8fafc',
          fontFamily: '"Space Grotesk", "Poppins", sans-serif',
        }}
      >
        <h2
          onMouseOver={this.incrementCount}
          style={{
            margin: 0,
            padding: '10px 14px',
            borderRadius: '12px',
            backgroundColor: 'rgba(9, 9, 19, 0.55)',
            color: '#ff9ebb',
            cursor: 'pointer',
          }}
        >
          Hovered {count} times 🕸️
        </h2>
      </div>
    );
  }
}

export default HoverCounter;