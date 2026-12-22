import React, { Component } from 'react';

class EventBind extends Component {
  constructor(props) {
    super(props);
    this.state = {
      message: 'Hello ✨',
    };

    // Approach 3 (recommended): bind once in the constructor
    this.clickHandler = this.clickHandler.bind(this);
  }

  clickHandler() {
    this.setState({
      message: 'Goodbye! ☁️',
    });
    console.log(this);
  }

  render() {
    return (
      <div style={{ margin: '24px' }}>
        <div style={{ fontSize: '28px', marginBottom: '12px' }}>
          {this.state.message}
        </div>
        <button
          onClick={this.clickHandler}
          style={{
            fontSize: '18px',
            padding: '10px 22px',
            borderRadius: '999px',
            border: '2px solid #ff9ebb',
            backgroundColor: '#ffe6ef',
            color: '#7a294b',
            cursor: 'pointer',
          }}
        >
          Click
        </button>
      </div>
    );
  }
}

export default EventBind;