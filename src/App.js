import React, { Component } from 'react';
import './App.css';
import ClickCounter from './components/ClickCounter';
import HoverCounter from './components/HoverCounter';

class App extends Component {
  render() {
    return (
      <div
        className="App"
        style={{
          minHeight: '100vh',
          padding: '32px 16px',
          background: 'radial-gradient(circle at top, #1d1135 0%, #090913 70%)',
        }}
      >
        <ClickCounter />
        <HoverCounter />
      </div>
    );
  }
}

export default App;