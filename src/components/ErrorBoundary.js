import React, { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.log(error);
    console.log(info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            margin: '14px auto',
            padding: '16px 20px',
            maxWidth: '360px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #2a0818 0%, #0f172a 100%)',
            border: '2px solid #ff1e56',
            boxShadow: '0 0 20px rgba(255, 30, 86, 0.45), 5px 5px 0px #00f5d4',
            color: '#ff9ebb',
            fontFamily: '"Space Grotesk", "Poppins", sans-serif',
            fontWeight: '700',
          }}
        >
          💥 Glitch in the Spider-Verse — Something went wrong
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;