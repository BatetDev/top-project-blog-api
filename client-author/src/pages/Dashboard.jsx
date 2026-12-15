import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { API_URL } from '../config.js';

function Dashboard({ token }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPosts = () => {
    fetch(`${API_URL}/posts?status=all`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch posts');
        return res.json();
      })
      .then((data) => setPosts(data.posts))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleTogglePublish = async (post) => {
    const nextStatus =
      post.publicationStatus === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    try {
      const res = await fetch(`${API_URL}/posts/${post.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ publicationStatus: nextStatus }),
      });

      if (!res.ok) throw new Error('Failed to update post status');
      fetchPosts(); // Refresh list to reflect new status
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeletePost = async (postId) => {
    if (
      !window.confirm(
        'Are you sure you want to delete this post and its comments?',
      )
    )
      return;

    try {
      const res = await fetch(`${API_URL}/posts/${postId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error('Failed to delete post');
      fetchPosts(); // Refresh list to remove delete post
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div className='text-gray-400'>Loading dashboard...</div>;
  if (error) return <div className='text-red-400'>Error: {error}</div>;

  return (
    <div>
      <div className='flex justify-between items-center mb-6'>
        <h1 className='text-2xl font-bold'>Posts Management</h1>
        <Link
          to='/posts/new'
          className='px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded transition'
        >
          + New Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className='text-gray-400'>No posts found. Create your first post!</p>
      ) : (
        <div className='space-y-4'>
          {posts.map((post) => (
            <div
              key={post.id}
              className='p-5 bg-gray-800 rounded-lg border border-gray-700 flex flex-col md:flex-row justify-between md:items-center gap-4'
            >
              <div>
                <div className='flex items-center space-x-3 mb-1'>
                  <h2 className='text-lg font-semibold text-white'>
                    {post.title}
                  </h2>
                  <span
                    className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${
                      post.publicationStatus === 'PUBLISHED'
                        ? 'bg-green-900/50 text-green-300 border border-green-700'
                        : 'bg-yellow-900/50 text-yellow-300 border border-yellow-700'
                    }`}
                  >
                    {post.publicationStatus}
                  </span>
                </div>
                <p className='text-xs text-gray-400'>
                  {new Date(post.createdAt).toLocaleDateString()} •{' '}
                  {post._count.comments} comments
                </p>
              </div>

              <div className='flex items-center space-x-3'>
                <button
                  onClick={() => handleTogglePublish(post)}
                  className='px-3 py-1.5 text-xs font-medium rounded border border-gray-600 hover:bg-gray-700 transition'
                >
                  {post.publicationStatus === 'PUBLISHED'
                    ? 'Unpublish'
                    : 'Publish'}
                </button>
                <Link
                  to={`/posts/${post.id}/edit`}
                  className='px-3 py-1.5 text-xs font-medium bg-gray-700 hover:bg-gray-600 text-white rounded transition'
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDeletePost(post.id)}
                  className='px-3 py-1.5 text-xs font-medium bg-red-900/50 hover:bg-red-800 text-red-200 border border-red-700 rounded transition'
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
