import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Home() {
  const [posts, setPosts]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => {
    axios.get('/api/posts')
      .then(r => setPosts(r.data))
      .catch(() => setError('Failed to load posts.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="center-msg">Loading posts…</div>;
  if (error)   return <div className="center-msg error">{error}</div>;

  return (
    <div className="page">
      <h1 className="page-title">Latest Posts</h1>
      {posts.length === 0 ? (
        <div className="empty-state">
          <p>No posts yet. Be the first to write one!</p>
          <Link to="/create" className="btn btn-primary">Write a post</Link>
        </div>
      ) : (
        <div className="post-grid">
          {posts.map(post => (
            <Link to={`/posts/${post._id}`} key={post._id} className="post-card">
              <h2 className="post-card-title">{post.title}</h2>
              <p className="post-card-meta">
                By <strong>{post.author?.username}</strong> ·{' '}
                {new Date(post.createdAt).toLocaleDateString()}
              </p>
              <p className="post-card-snippet">
                {post.content.slice(0, 150)}{post.content.length > 150 ? '…' : ''}
              </p>
              <span className="read-more">Read more →</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
