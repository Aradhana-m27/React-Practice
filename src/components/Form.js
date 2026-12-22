import React, { Component } from 'react';

class Form extends Component {
  constructor(props) {
    super(props);
    this.state = {
      username: '',
      comments: '',
      topic: 'react',
    };
  }

  handleUsernameChange = (event) => {
    this.setState({
      username: event.target.value,
    });
  };

  handleCommentsChange = (event) => {
    this.setState({
      comments: event.target.value,
    });
  };

  handleTopicChange = (event) => {
    this.setState({
      topic: event.target.value,
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    alert(`${this.state.username} ${this.state.comments} ${this.state.topic}`);
  };

  render() {
    const { username, comments, topic } = this.state;

    return (
      <form
        onSubmit={this.handleSubmit}
        style={{
          margin: '32px auto',
          padding: '24px',
          maxWidth: '380px',
          borderRadius: '24px',
          backgroundColor: '#fff5f8',
          border: '2px solid #ffc2d4',
          textAlign: 'left',
          fontSize: '18px',
        }}
      >
        <div style={{ marginBottom: '14px' }}>
          <label>Username ✨</label>
          <input
            type="text"
            value={username}
            onChange={this.handleUsernameChange}
            style={{ display: 'block', width: '100%', padding: '8px', marginTop: '6px' }}
          />
        </div>

        <div style={{ marginBottom: '14px' }}>
          <label>Comments ☁️</label>
          <textarea
            value={comments}
            onChange={this.handleCommentsChange}
            style={{ display: 'block', width: '100%', padding: '8px', marginTop: '6px' }}
          />
        </div>

        <div style={{ marginBottom: '18px' }}>
          <label>Topic 🌸</label>
          <select
            value={topic}
            onChange={this.handleTopicChange}
            style={{ display: 'block', width: '100%', padding: '8px', marginTop: '6px' }}
          >
            <option value="react">React</option>
            <option value="angular">Angular</option>
            <option value="vue">Vue</option>
          </select>
        </div>

        <button
          type="submit"
          style={{
            fontSize: '18px',
            padding: '10px 22px',
            borderRadius: '999px',
            border: '2px solid #ff9ebb',
            backgroundColor: '#ffe6ef',
            color: '#7a294b',
            cursor: 'pointer',
          }}
        >
          Submit 💕
        </button>
      </form>
    );
  }
}

export default Form;