import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import blogsService from '../services/blogs.service.js';

export const getBlogs = asyncHandler(async (req, res) => {
  const { category, search } = req.query;
  const data = blogsService.getBlogs({ category, search });
  return ApiResponse.ok(res, data, 'Articles retrieved successfully');
});

export const getBlogBySlug = asyncHandler(async (req, res) => {
  const article = blogsService.getBlogBySlug(req.params.slug);
  return ApiResponse.ok(res, article, 'Article retrieved successfully');
});

export default { getBlogs, getBlogBySlug };
