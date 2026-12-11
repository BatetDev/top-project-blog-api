import { Router } from 'express';
import {
  getCommentsByPostId,
  createComment,
  deleteComment,
} from '../controllers/commentController.js';
import { requireAuth } from '../middleware/auth.js';

// mergeParams: true allows access to :postId defined in the parent route
const router = Router({ mergeParams: true });

// GET /api/posts/:postId/comments (Public)
router.get('/', getCommentsByPostId);

// POST /api/posts/:postId/comments (Public)
router.post('/', createComment);

// DELETE /api/posts/:postId/comments/:commentId (Author only)
router.delete('/:commentId', requireAuth, deleteComment);

export default router;
