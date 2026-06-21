import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function PostDetail() {
  const { id }   = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [post, setPost]         = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNew]    = useState('');
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const [cBusy, setCBusy]       = useState(false);

  useEffect(() => {
    Promise.all([
      axios.get(`/api/posts/${id}`),
      axios.get(`/api/comments/${id}`),
    ])
      .then(([p, c]) => { setPost(p.data); setComments(c.data); })
      .catch(() => setError('Failed to load post'))
      .finally(() => setLoading(false));
  }, [id]);

  const deletePost = async () => {
    if (!window.confirm('Delete this post?')) return;
    await axios.delete(`/api/posts/${id}`);
    navigate('/');
  };

  const submitComment = async e => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setCBusy(true);
    try {
      const { data } = await axios.post(`/api/comments/${id}`, { text: newComment });
      setComments([...comments, data]);
      setNew('');
    } catch {
      alert('Failed to post comment');
    } finally {
      setCBusy(false);
    }
  };

  const deleteComment = async (cid) => {
    if (!window.confirm('Delete this comment?')) return;
    await axios.delete(`/api/comments/${cid}`);
    setComments(comments.filter(c => c._id !== cid));
  };

  if (loading) return <div className="center-msg">Loading…</div>;
  if (error)   return <div className="center-msg error">{error}</div>;
  if (!post)   return null;

  const isAuthor = user && post.author?._id === user.id;

  return (
    <div className="page narrow">
      {/* Post header */}
      <div className="post-header">
        <Link to="/" className="back-link">← All posts</Link>
        <h1 className="post-title">{post.title}</h1>
        <p className="post-meta">
          By <strong>{post.author?.username}</strong> ·{' '}
          {new Date(post.createdAt).toLocaleDateString()}
        </p>
        {isAuthor && (
          <div className="post-actions">
            <Link to={`/edit/${post._id}`} className="btn btn-outline btn-sm">Edit</Link>
            <button onClick={deletePost} className="btn btn-danger btn-sm">Delete</button>
          </div>
        )}
      </div>

      {/* Post content */}
      <div className="post-content">
        {post.content.split('\n').map((line, i) =>
          line ? <p key={i}>{line}</p> : <br key={i} />
        )}
      </div>

      {/* Comments */}
      <div className="comments-section">
        <h3 className="comments-title">
          {comments.length} Comment{comments.length !== 1 ? 's' : ''}
        </h3>

        {comments.map(c => (
          <div key={c._id} className="comment-card">
            <div className="comment-top">
              <strong>{c.author?.username}</strong>
              <span className="comment-date">
                {new Date(c.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p className="comment-text">{c.text}</p>
            {user && c.author?._id === user.id && (
              <button
                onClick={() => deleteComment(c._id)}
                className="btn btn-danger btn-xs"
              >Delete</button>
            )}
          </div>
        ))}

        {user ? (
          <form onSubmit={submitComment} className="comment-form">
            <textarea
              value={newComment}
              onChange={e => setNew(e.target.value)}
              rows={3}
              placeholder="Write a comment…"
              required
            />
            <button type="submit" className="btn btn-primary btn-sm" disabled={cBusy}>
              {cBusy ? 'Posting…' : 'Post comment'}
            </button>
          </form>
        ) : (
          <p className="login-prompt">
            <Link to="/login">Log in</Link> to leave a comment.
          </p>
        )}
      </div>
    </div>
  );
}
