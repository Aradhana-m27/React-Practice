import React, { Component } from 'react';

class RegComp extends Component {
  render() {
    console.log('Regular Comp render ✨');
    return (
      <div
        style={{
          margin: '10px auto',
          padding: '10px 16px',
          maxWidth: '340px',
          borderRadius: '16px',
          backgroundColor: '#e8f4ff',
          color: '#1f4e78',
        }}
      >
        Regular Comp ☁️ — {this.props.name}
      </div>
    );
  }
}

export default RegComp;