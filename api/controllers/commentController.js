import prisma from '../lib/prisma.js';

// Get /api/posts/:postId/comments (Public)
export const getCommentsByPostId = async (req, res) => {
  try {
    const postId = parseInt(req.params.postId, 10);
    if (isNaN(postId)) {
      return res.status(400).json({ error: 'Invalid post ID' });
    }

    const comments = await prisma.comment.findMany({
      where: { postId },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ comments });
  } catch (error) {
    console.error('Error fetching comments:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// POST /api/posts/:postId/comments (Public)
export const createComment = async (req, res) => {
  try {
    const postId = parseInt(req.params.postId, 10);
    if (isNaN(postId)) {
      // 400 Bad Request: Client sent an invalid parameter format
      return res.status(400).json({ error: 'Invalid post ID' });
    }

    const { authorName, body } = req.body;
    if (!body || body.trim() === '') {
      // 400 Bad Request: Required data is missing or empty
      return res.status(400).json({ error: 'Comment body is required' });
    }

    const comment = await prisma.comment.create({
      data: {
        body,
        authorName: authorName?.trim() || 'Anonymous',
        postId,
      },
    });

    // 201 Created: New resource successfully generated
    res.status(201).json({ message: 'Comment created successfully', comment });
  } catch (error) {
    // P2003: Foreign key constraint failed (postId does not exist in Post table)
    if (error.code === 'P2003') {
      // 404 Not Found: The post you are commenting on does not exist
      return res.status(404).json({ error: 'Post not found' });
    }
    console.error('Error creating comment:', error);
    // 500 Internal Server Error: Generic unexpected server failure
    res.status(500).json({ error: 'Internal server error' });
  }
};

// DELETE /api/posts/:postId/comments/:commentId (Author only)
export const deleteComment = async (req, res) => {
  try {
    const postId = parseInt(req.params.postId, 10);
    const commentId = parseInt(req.params.commentId, 10);

    if (isNaN(postId) || isNaN(commentId)) {
      return res.status(400).json({ error: 'Invalid ID parameter' });
    }

    const result = await prisma.comment.deleteMany({
      where: {
        id: commentId,
        postId: postId, // Enforces that comment belongs to this specific post
      },
    });

    if (result.count === 0) {
      return res.status(404).json({ error: 'Comment not found on this post' });
    }

    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    console.error('Error deleting comment:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
