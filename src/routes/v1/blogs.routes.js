import { Router } from 'express';
import { getBlogBySlug, getBlogs } from '../../controllers/blogs.controller.js';

const router = Router();

/**
 * GET /api/v1/blogs?category=&search= — published article listing.
 * GET /api/v1/blogs/:slug — full article with related and adjacent articles.
 */
router.get('/', getBlogs);
router.get('/:slug', getBlogBySlug);

export default router;
