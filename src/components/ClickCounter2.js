import React, { Component } from 'react';

class ClickCounter extends Component {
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
          background: 'linear-gradient(135deg, #16122b 0%, #2a1442 100%)',
          border: '2px solid #ff2a85',
          boxShadow: '0 0 16px rgba(255, 42, 133, 0.3), 5px 5px 0px #00f5d4',
          color: '#f8fafc',
          fontFamily: '"Space Grotesk", "Poppins", sans-serif',
        }}
      >
        <button
          onClick={this.incrementCount}
          style={{
            padding: '10px 18px',
            borderRadius: '999px',
            border: '2px solid #00f5d4',
            backgroundColor: '#0f172a',
            color: '#00f5d4',
            fontWeight: '700',
            cursor: 'pointer',
          }}
        >
          Clicked {count} times ⚡
        </button>
      </div>
    );
  }
}

export default ClickCounter;