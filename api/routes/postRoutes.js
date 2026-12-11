import { Router } from 'express';
import {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} from '../controllers/postController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// Public routes
router.get('/', getPosts);
router.get('/:postId', getPostById);

// Protected routes (Author only)
router.post('/', requireAuth, createPost);
router.put('/', requireAuth, updatePost);
router.delete('/', requireAuth, deletePost);

export default router;
