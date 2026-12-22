import React, { Component } from 'react';

class LifecycleB extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: 'Ara',
    };
    console.log('LifecycleB constructor');
  }

  static getDerivedStateFromProps(props, state) {
    console.log('LifecycleB getDerivedStateFromProps');
    return null;
  }

  componentDidMount() {
    console.log('LifecycleB componentDidMount');
  }

  shouldComponentUpdate() {
    console.log('LifecycleB shouldComponentUpdate');
    return true;
  }

  getSnapshotBeforeUpdate(prevProps, prevState) {
    console.log('LifecycleB getSnapshotBeforeUpdate');
    return null;
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    console.log('LifecycleB componentDidUpdate');
  }

  render() {
    console.log('LifecycleB render');
    return (
      <div
        style={{
          marginTop: '14px',
          padding: '12px',
          borderRadius: '16px',
          backgroundColor: '#e8f4ff',
          color: '#1f4e78',
        }}
      >
        LifecycleB ☁️
      </div>
    );
  }
}

export default LifecycleB;