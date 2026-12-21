import prisma from '../lib/prisma.js';

// GET /api/posts (Public)
// Query params: ?status=all (for author dashboard) or default to PUBLISHED
export const getPosts = async (req, res) => {
  try {
    const { status } = req.query;

    // If query ?status=all, return all posts. Otherwise, only PUBLISHED posts.
    const where = status === 'all' ? {} : { publicationStatus: 'PUBLISHED' };

    const posts = await prisma.post.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { id: true, username: true },
        },
        _count: {
          select: { comments: true }, // returns total comment count for each post
        },
      },
    });

    res.json({ posts });
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// GET /api/posts/:postId (Public)
export const getPostById = async (req, res) => {
  try {
    const postId = parseInt(req.params.postId, 10);

    if (isNaN(postId)) {
      return res.status(400).json({ error: 'Invalid post ID' });
    }

    const post = await prisma.post.findUnique({
      where: { id: postId },
      include: {
        user: {
          select: { id: true, username: true },
        },
      },
    });

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json({ post });
  } catch (error) {
    console.error('Error fetching post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// POST /api/posts (Author only)
export const createPost = async (req, res) => {
  try {
    const { title, body, tags, publicationStatus } = req.body;

    if (!title || !body) {
      return res.status(400).json({ error: 'Title and body are required' });
    }

    const post = await prisma.post.create({
      data: {
        title,
        body,
        tags: tags || [],
        publicationStatus: publicationStatus || 'DRAFT',
        userId: req.user.id, // populated by requireAuth middleware!
      },
    });

    res.status(201).json({ message: 'Post created successfully', post });
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// PUT /api/posts/:postId (Author only)
export const updatePost = async (req, res) => {
  try {
    const postId = parseInt(req.params.postId, 10);

    if (isNaN(postId)) {
      return res.status(400).json({ error: 'Invalid post ID' });
    }

    const { title, body, tags, publicationStatus } = req.body;

    const updatedPost = await prisma.post.update({
      where: { id: postId },
      data: {
        ...(title && { title }),
        ...(body && { body }),
        ...(tags && { tags }),
        ...(publicationStatus && { publicationStatus }),
      },
    });

    res.json({ message: 'Post updated successfully', post: updatedPost });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Post not found' });
    }
    console.error('Error updating post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// DELETE /api/posts/:postId (Author only)
export const deletePost = async (req, res) => {
  try {
    const postId = parseInt(req.params.postId, 10);

    if (isNaN(postId)) {
      return res.status(400).json({ error: 'Invalid post ID' });
    }

    await prisma.post.delete({
      where: { id: postId },
    });

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Post not found' });
    }
    console.error('Error updating post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
