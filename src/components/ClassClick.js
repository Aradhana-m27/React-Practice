import React, { Component } from 'react';

class ClassClick extends Component {
  clickHandler() {
    console.log('Yay! Class button got booped!');
  }

  render() {
    return (
      <div style={{ margin: '18px' }}>
        <button
          onClick={this.clickHandler}
          style={{
            fontSize: '18px',
            padding: '10px 22px',
            borderRadius: '999px',
            border: '2px solid #a9d6ff',
            backgroundColor: '#e8f4ff',
            color: '#1f4e78',
            cursor: 'pointer',
          }}
        >
          Clicky cloud ☁️
        </button>
      </div>
    );
  }
}

export default ClassClick;