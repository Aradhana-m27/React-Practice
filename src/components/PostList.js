import React, { Component } from 'react';
import axios from 'axios';

class PostList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      posts: [],
      errorMsg: '',
    };
  }

  componentDidMount() {
    axios
      .get('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        console.log(response);
        this.setState({ posts: response.data });
      })
      .catch((error) => {
        console.log(error);
        this.setState({ errorMsg: 'Error retrieving data' });
      });
  }

  render() {
    const { posts, errorMsg } = this.state;

    return (
      <div
        style={{
          margin: '28px auto',
          padding: '22px',
          maxWidth: '640px',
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
          List of Posts ⚡
        </h2>

        {posts.length
          ? posts.map((post) => (
              <div
                key={post.id}
                style={{
                  marginBottom: '12px',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(9, 9, 19, 0.65)',
                  border: '1px solid rgba(255, 42, 133, 0.45)',
                  color: '#f8fafc',
                }}
              >
                <strong style={{ color: '#ff9ebb' }}>#{post.id}</strong>{' '}
                {post.title}
              </div>
            ))
          : null}

        {errorMsg ? (
          <div style={{ color: '#ff4d6d', fontWeight: 700 }}>{errorMsg}</div>
        ) : null}
      </div>
    );
  }
}

export default PostList;