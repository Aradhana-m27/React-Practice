import React, { Component } from 'react';
import Input from './Input';

class FocusInput extends Component {
  constructor(props) {
    super(props);
    this.componentRef = React.createRef();
  }

  clickHandler = () => {
    this.componentRef.current.focusInput();
  };

  render() {
    return (
      <div
        style={{
          margin: '28px auto',
          padding: '22px',
          maxWidth: '380px',
          borderRadius: '22px',
          backgroundColor: '#fff5f8',
          border: '2px solid #ffc2d4',
        }}
      >
        <Input ref={this.componentRef} />
        <button
          onClick={this.clickHandler}
          style={{
            marginTop: '14px',
            fontSize: '17px',
            padding: '10px 22px',
            borderRadius: '999px',
            border: '2px solid #ff9ebb',
            backgroundColor: '#ffe6ef',
            color: '#7a294b',
            cursor: 'pointer',
          }}
        >
          Focus Input 💕
        </button>
      </div>
    );
  }
}

export default FocusInput;