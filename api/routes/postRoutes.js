import { Router } from 'express';
import {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} from '../controllers/postController.js';
import { requireAuth } from '../middleware/auth.js';
import commentRoutes from './commentRoutes.js';

const router = Router();

// Public routes
router.get('/', getPosts);
router.get('/:postId', getPostById);

// Protected routes (Author only)
router.post('/', requireAuth, createPost);
router.put('/:postId', requireAuth, updatePost);
router.delete('/:postId', requireAuth, deletePost);

// Re-route nested comment endpoints: /api/posts/:postId/comments
router.use('/:postId/comments', commentRoutes);

export default router;
