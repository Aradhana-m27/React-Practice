import React, { Component } from 'react';

class Message extends Component {
  constructor() {
    super();
    this.state = {
      message: 'Welcome visitor, Do not click.',
    };
  }

  changeMessage() {
    this.setState({
      message: 'Thank you. i know you will click..<3',
    });
  }

  render() {
    return (
      <div>
        <h1>{this.state.message}</h1>
        <button onClick={() => this.changeMessage()}>DON'T CLICK!!</button>
      </div>
    );
  }
}

export default Message;