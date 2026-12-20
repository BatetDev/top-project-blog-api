import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { API_URL } from '../config.js';

function PostForm({ token }) {
  const { postId } = useParams();
  const isEditMode = Boolean(postId);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [publicationStatus, setPublicationStatus] = useState('DRAFT');
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const fetchComments = useCallback(() => {
    if (!isEditMode) return;
    fetch(`${API_URL}/posts/${postId}/comments`)
      .then((res) => res.json())
      .then((data) => setComments(data.comments || []))
      .catch((err) => console.error('Error fetching comments:', err));
  }, [isEditMode, postId]);

  useEffect(() => {
    if (!isEditMode) return;

    fetch(`${API_URL}/posts/${postId}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load post');
        return res.json();
      })
      .then((data) => {
        setTitle(data.post.title);
        setBody(data.post.body);
        setPublicationStatus(data.post.publicationStatus);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));

    fetchComments();
  }, [postId, isEditMode, fetchComments]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const url = isEditMode ? `${API_URL}/posts/${postId}` : `${API_URL}/posts`;
    const method = isEditMode ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, body, publicationStatus }),
      });

      if (!res.ok)
        throw new Error(`Failed to ${isEditMode ? 'update' : 'create'} post`);

      navigate('/'); // Redirect to dashboard on success
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?'))
      return;

    try {
      const res = await fetch(
        `${API_URL}/posts/${postId}/comments/${commentId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!res.ok) throw new Error('Failed to delete comment');
      fetchComments(); // Refresh comments list
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div className='text-gray-400'>Loading editor...</div>;

  return (
    <div className='max-w-3xl mx-auto space-y-8'>
      <div>
        <Link to='/' className='text-sm text-blue-400 hover:text-blue-300'>
          &larr; Back to Dashboard
        </Link>
        <h1 className='text-2xl font-bold mt-2'>
          {isEditMode ? 'Edit Post' : 'Create New Post'}
        </h1>
      </div>

      {error && (
        <div className='p-3 bg-red-900/50 border border-red-700 text-red-200 text-sm rounded'>
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className='space-y-6 bg-gray-800 p-6 rounded-lg border border-gray-700'
      >
        <div>
          <label className='block text-sm font-medium text-gray-300 mb-1'>
            Title
          </label>
          <input
            type='text'
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className='w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500'
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-gray-300 mb-1'>
            Status
          </label>
          <select
            value={publicationStatus}
            onChange={(e) => setPublicationStatus(e.target.value)}
            className='bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500'
          >
            <option value='DRAFT'>Draft</option>
            <option value='PUBLISHED'>Published</option>
          </select>
        </div>

        <div>
          <label className='block text-sm font-medium text-gray-300 mb-1'>
            Content
          </label>
          <textarea
            required
            rows='10'
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className='w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500 font-mono text-sm'
          />
        </div>

        <button
          type='submit'
          disabled={submitting}
          className='px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-medium rounded transition'
        >
          {submitting
            ? 'Saving...'
            : isEditMode
              ? 'Update Post'
              : 'Create Post'}
        </button>
      </form>

      {/* Comment Moderation (Only visible when editing an existing post) */}
      {isEditMode && (
        <section className='bg-gray-800 p-6 rounded-lg border border-gray-700 space-y-4'>
          <h2 className='text-xl font-bold'>Comments ({comments.length})</h2>
          {comments.length === 0 ? (
            <p className='text-gray-400 text-sm'>
              No comments on this post yet.
            </p>
          ) : (
            <div className='space-y-3'>
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className='p-3 bg-gray-900 rounded border border-gray-800 flex justify-between items-start gap-4'
                >
                  <div>
                    <div className='text-xs text-gray-400 mb-1'>
                      <span className='font-semibold text-gray-200'>
                        {comment.authorName}
                      </span>{' '}
                      • {new Date(comment.createdAt).toLocaleDateString()}
                    </div>
                    <p className='text-sm text-gray-300'>{comment.body}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteComment(comment.id)}
                    className='px-2 py-1 bg-red-900/40 hover:bg-red-800 text-red-300 border border-red-700/50 rounded text-xs transition'
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default PostForm;
