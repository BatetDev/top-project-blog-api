import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { API_URL } from '../config.js';

function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/posts`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch posts');
        return res.json();
      })
      .then((data) => setPosts(data.posts))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className='text-gray-400'>Loading posts...</div>;
  if (error) return <div className='text-red-400'>Error: {error}</div>;

  return (
    <div className='space-y-6'>
      {posts.length === 0 ? (
        <p className='text-gray-400'>No published posts yet.</p>
      ) : (
        posts.map((post) => (
          <article
            key={post.id}
            className='p-6 bg-gray-800 rounded-lg border border-gray-700 hover:border-gray-600'
          >
            <h2 className='text-xl font-semibold mb-2'>
              <Link
                to={`/posts/${post.id}`}
                className='text-blue-400 hover:text-blue-300 transition'
              >
                {post.title}
              </Link>
            </h2>

            <p className='text-gray-300 line-clamp-3 mb-4'>{post.body}</p>

            <div className='flex items-center text-sm text-gray-400 space-x-4'>
              <span>By {post.user.username}</span>
              <span>•</span>
              <span>{new Date(post.createdAt).toLocaleDateString()}</span>
              <span>•</span>
              <span>
                {post._count?.comments
                  ? `${post._count.comments} comment${post._count.comments === 1 ? '' : 's'}`
                  : 'No comments'}
              </span>
            </div>
          </article>
        ))
      )}
    </div>
  );
}

export default PostList;
