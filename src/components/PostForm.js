import React, { Component } from 'react';
import axios from 'axios';

class PostForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      userId: '',
      title: '',
      body: '',
      statusMsg: '',
    };
  }

  changeHandler = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  submitHandler = (e) => {
    e.preventDefault();
    axios
      .post('https://jsonplaceholder.typicode.com/posts', {
        userId: this.state.userId,
        title: this.state.title,
        body: this.state.body,
      })
      .then((response) => {
        console.log(response);
        this.setState({ statusMsg: `Created post #${response.data.id}` });
      })
      .catch((error) => {
        console.log(error);
        this.setState({ statusMsg: 'Error posting data' });
      });
  };

  render() {
    const { userId, title, body, statusMsg } = this.state;

    return (
      <div
        style={{
          margin: '28px auto',
          padding: '24px',
          maxWidth: '460px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, #16122b 0%, #2a1442 100%)',
          border: '2px solid #00f5d4',
          boxShadow: '0 0 18px rgba(0, 245, 212, 0.25), 5px 5px 0px #ff2a85',
          color: '#f8fafc',
          fontFamily: '"Space Grotesk", "Poppins", sans-serif',
          textAlign: 'left',
        }}
      >
        <h2 style={{ margin: '0 0 16px', color: '#00f5d4' }}>
          Create Post ⚡
        </h2>

        <form onSubmit={this.submitHandler}>
          <div style={{ marginBottom: '12px' }}>
            <input
              type="text"
              name="userId"
              value={userId}
              onChange={this.changeHandler}
              placeholder="User ID (e.g. 1)"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '10px',
                border: '1px solid #ff2a85',
                backgroundColor: '#090913',
                color: '#f8fafc',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ marginBottom: '12px' }}>
            <input
              type="text"
              name="title"
              value={title}
              onChange={this.changeHandler}
              placeholder="Title"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '10px',
                border: '1px solid #ff2a85',
                backgroundColor: '#090913',
                color: '#f8fafc',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <input
              type="text"
              name="body"
              value={body}
              onChange={this.changeHandler}
              placeholder="Body"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '10px',
                border: '1px solid #ff2a85',
                backgroundColor: '#090913',
                color: '#f8fafc',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              padding: '10px 20px',
              borderRadius: '999px',
              border: 'none',
              backgroundColor: '#00f5d4',
              color: '#090913',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Submit
          </button>
        </form>

        {statusMsg ? (
          <div style={{ marginTop: '14px', color: '#ff9ebb', fontWeight: 600 }}>
            {statusMsg}
          </div>
        ) : null}
      </div>
    );
  }
}

export default PostForm;