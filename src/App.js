import React, { Component } from 'react';
import './App.css';
import ComponentC from './components/ComponentC';
import { UserProvider } from './components/userContext';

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
        <UserProvider value="Kikii..">
          <ComponentC />
        </UserProvider>
      </div>
    );
  }
}

export default App;