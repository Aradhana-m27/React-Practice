import React, { Component } from 'react';
import './App.css';
import PostForm from './components/PostForm';

class App extends Component {
  render() {
    return (
      <div
        className="App"
        style={{
          minHeight: '100vh',
          padding: '24px 16px',
          background: 'radial-gradient(circle at top, #1d1135 0%, #090913 70%)',
        }}
      >
        <PostForm />
      </div>
    );
  }
}

export default App;