import React, { Component } from 'react';
import LifecycleB from './LifecycleB';

class LifecycleA extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: 'Ara',
    };
    console.log('LifecycleA constructor');
  }

  static getDerivedStateFromProps(props, state) {
    console.log('LifecycleA getDerivedStateFromProps');
    return null;
  }

  componentDidMount() {
    console.log('LifecycleA componentDidMount');
  }

  shouldComponentUpdate() {
    console.log('LifecycleA shouldComponentUpdate');
    return true;
  }

  getSnapshotBeforeUpdate(prevProps, prevState) {
    console.log('LifecycleA getSnapshotBeforeUpdate');
    return null;
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    console.log('LifecycleA componentDidUpdate');
  }

  changeState = () => {
    this.setState({
      name: 'Codevolution',
    });
  };

  render() {
    console.log('LifecycleA render');
    return (
      <div
        style={{
          margin: '28px auto',
          padding: '20px',
          maxWidth: '420px',
          borderRadius: '22px',
          backgroundColor: '#fff5f8',
          border: '2px solid #ffc2d4',
          color: '#7a294b',
        }}
      >
        <div>LifecycleA ✨ — {this.state.name}</div>
        <button
          onClick={this.changeState}
          style={{
            marginTop: '12px',
            fontSize: '16px',
            padding: '8px 18px',
            borderRadius: '999px',
            border: '2px solid #ff9ebb',
            backgroundColor: '#ffe6ef',
            color: '#7a294b',
            cursor: 'pointer',
          }}
        >
          Change state 💕
        </button>
        <LifecycleB />
      </div>
    );
  }
}

export default LifecycleA;