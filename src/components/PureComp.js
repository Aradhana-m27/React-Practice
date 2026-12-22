import React, { PureComponent } from 'react';

class PureComp extends PureComponent {
  render() {
    console.log('Pure Comp render 🌸');
    return (
      <div
        style={{
          margin: '10px auto',
          padding: '10px 16px',
          maxWidth: '340px',
          borderRadius: '16px',
          backgroundColor: '#ffe6ef',
          color: '#7a294b',
        }}
      >
        Pure Comp 💕 — {this.props.name}
      </div>
    );
  }
}

export default PureComp;