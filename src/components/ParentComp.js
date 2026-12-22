import React, { Component } from 'react';
import MemoComp from './MemoComp';
// import RegComp from './RegComp';
// import PureComp from './PureComp';

class ParentComp extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: 'Ara',
    };
  }

  componentDidMount() {
    setInterval(() => {
      this.setState({
        name: 'Ara',
      });
    }, 2000);
  }

  render() {
    console.log('Parent Comp render 🎀');
    return (
      <div style={{ margin: '24px' }}>
        <h2>Parent Comp ✨</h2>
        <MemoComp name={this.state.name} />
        {/* <RegComp name={this.state.name} /> */}
        {/* <PureComp name={this.state.name} /> */}
      </div>
    );
  }
}

export default ParentComp;