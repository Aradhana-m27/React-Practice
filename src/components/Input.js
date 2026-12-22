import React, { Component } from 'react';

class Input extends Component {
  constructor(props) {
    super(props);
    this.inputRef = React.createRef();
  }

  focusInput() {
    this.inputRef.current.focus();
  }

  render() {
    return (
      <div>
        <input
          type="text"
          ref={this.inputRef}
          placeholder="Tap the button to focus me ✨"
          style={{
            padding: '10px 14px',
            fontSize: '16px',
            borderRadius: '12px',
            border: '2px solid #ff9ebb',
            width: '100%',
            boxSizing: 'border-box',
          }}
        />
      </div>
    );
  }
}

export default Input;