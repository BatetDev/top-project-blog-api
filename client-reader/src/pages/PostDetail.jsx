import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { API_URL } from '../config.js';

function PostDetail() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/posts/${postId}`)
      .then((res) => {
        if (!res.ok) throw new Error('Post not found');
        return res.json();
      })
      .then((data) => setPost(data.post))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [postId]);

  const [comments, setComments] = useState([]);

  const fetchComments = useCallback(() => {
    fetch(`${API_URL}/posts/${postId}/comments`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch comments');
        return res.json();
      })
      .then((data) => setComments(data.comments))
      .catch((err) => console.error('Error fetching comments:', err));
  }, [postId]);

  useEffect(() => {
    fetchComments();
  }, [postId, fetchComments]);

  const [authorName, setAuthorName] = useState('');
  const [commentBody, setCommentBody] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    if (!commentBody.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/posts/${postId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ authorName, body: commentBody }),
      });

      if (!res.ok) throw new Error('Failed to submit comment');

      setCommentBody('');
      fetchComments();
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className='text-gray-400'>Loading post...</div>;
  if (error) return <div className='text-red-400'>Error: {error}</div>;
  if (!post) return <div className='text-gray-400'>Post not found.</div>;

  return (
    <div className='space-y-8'>
      <Link to='/' className='text-blue-400 hover:text-blue-300 text-sm'>
        &larr; Back to all posts
      </Link>

      <article className='border-b border-gray-800 pb-8'>
        <h1 className='text-3xl font-bold mb-4'>{post.title}</h1>
        <div className='text-sm text-gray-400 mb-6'>
          <span>By {post.user.username}</span> •{' '}
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        </div>
        <div className='text-gray-300 whitespace-pre-wrap leading-relaxed'>
          {post.body}
        </div>
      </article>

      <section className='space-y-4'>
        <h2 className='text-2xl font-bold'>Comments ({comments.length})</h2>

        <form
          onSubmit={handleSubmitComment}
          className='space-y-3 mb-6 bg-gray-800/50 p-4 rounded border border-gray-700'
        >
          <input
            type='text'
            placeholder='Your name (optional, defaults to Anonymous)'
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            className='w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-blue-500'
          />
          <textarea
            required
            rows='3'
            placeholder='Write a comment...'
            value={commentBody}
            onChange={(e) => setCommentBody(e.target.value)}
            className='w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-blue-500'
          />
          <button
            type='submit'
            disabled={submitting}
            className='px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-sm font-medium rounded transition'
          >
            {submitting ? 'Posting...' : 'Post Comment'}
          </button>
        </form>

        {comments.length === 0 ? (
          <p className='text-gray-500'>
            No comments yet. Be the first to comment!
          </p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className='p-4 bg-gray-800 rounded border border-gray-700'
            >
              <div className='flex justify-between text-xs text-gray-400 mb-2'>
                <span className='font-semibold text-gray-200'>
                  {comment.authorName}
                </span>
                <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
              </div>
              <p className='text-gray-300 text-sm whitespace-pre-wrap'>
                {comment.body}
              </p>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default PostDetail;
