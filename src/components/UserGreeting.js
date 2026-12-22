import React, { Component } from 'react';

class UserGreeting extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoggedIn: true,
    };
  }

  render() {
    // 3. Ternary conditional operator (recommended for most cases)
    return this.state.isLoggedIn ? (
      <div style={{ margin: '24px', fontSize: '28px' }}>Welcome ARAAAA ✨</div>
    ) : (
      <div style={{ margin: '24px', fontSize: '28px' }}>Welcome Guest ☁️</div>
    );

    // 4. Short-circuit operator (render something OR nothing)
    // return this.state.isLoggedIn && <div>Welcome ARAAAA ✨</div>;

    // 2. Element variables
    // let message;
    // if (this.state.isLoggedIn) {
    //   message = <div>Welcome ARAAAA ✨</div>;
    // } else {
    //   message = <div>Welcome Guest ☁️</div>;
    // }
    // return <div>{message}</div>;

    // 1. if/else
    // if (this.state.isLoggedIn) {
    //   return <div>Welcome ARAAAA ✨</div>;
    // } else {
    //   return <div>Welcome Guest ☁️</div>;
    // }
  }
}

export default UserGreeting;