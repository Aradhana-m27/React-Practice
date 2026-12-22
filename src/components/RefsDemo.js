import React, { Component } from 'react';

class RefsDemo extends Component {
  constructor(props) {
    super(props);
    this.inputRef = React.createRef();

    // Callback ref (older approach)
    this.cbRef = null;
    this.setCbRef = (element) => {
      this.cbRef = element;
    };
  }

  componentDidMount() {
    // 1. createRef focus on load
    this.inputRef.current.focus();
    console.log(this.inputRef);

    // 2. Callback ref focus (comment out above & swap ref on input to try)
    // if (this.cbRef) {
    //   this.cbRef.focus();
    // }
  }

  clickHandler = () => {
    alert(this.inputRef.current.value);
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
        <input
          type="text"
          ref={this.inputRef}
          placeholder="Type something cute ✨"
          style={{
            padding: '10px 14px',
            fontSize: '16px',
            borderRadius: '12px',
            border: '2px solid #ff9ebb',
            width: '100%',
            boxSizing: 'border-box',
          }}
        />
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
          Show value 💕
        </button>
      </div>
    );
  }
}

export default RefsDemo;