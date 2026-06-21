import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

export default function PostForm() {
  const { id }     = useParams();           // defined when editing
  const navigate   = useNavigate();
  const isEdit     = Boolean(id);
  const [form, setForm]   = useState({ title: '', content: '' });
  const [error, setError] = useState('');
  const [busy, setBusy]   = useState(false);

  useEffect(() => {
    if (isEdit) {
      axios.get(`/api/posts/${id}`)
        .then(r => setForm({ title: r.data.title, content: r.data.content }))
        .catch(() => setError('Failed to load post'));
    }
  }, [id, isEdit]);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      const method = isEdit ? 'put' : 'post';
      const url    = isEdit ? `/api/posts/${id}` : '/api/posts';
      const { data } = await axios[method](url, form);
      navigate(`/posts/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save post');
      setBusy(false);
    }
  };

  return (
    <div className="page narrow">
      <h1 className="page-title">{isEdit ? 'Edit Post' : 'New Post'}</h1>
      {error && <div className="alert alert-error">{error}</div>}
      <form onSubmit={submit} className="post-form">
        <label>Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handle}
          placeholder="Give your post a title…"
          required
        />
        <label>Content</label>
        <textarea
          name="content"
          value={form.content}
          onChange={handle}
          rows={14}
          placeholder="Write your post here…"
          required
        />
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? 'Saving…' : isEdit ? 'Save changes' : 'Publish'}
          </button>
          <button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
