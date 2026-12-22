import React, { Component } from 'react';
import FRInput from './FRInput';

class FRParentInput extends Component {
  constructor(props) {
    super(props);
    this.inputRef = React.createRef();
  }

  clickHandler = () => {
    this.inputRef.current.focus();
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
        <FRInput ref={this.inputRef} />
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

export default FRParentInput;