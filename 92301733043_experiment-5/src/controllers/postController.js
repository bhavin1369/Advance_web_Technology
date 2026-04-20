import Post from '../models/Post.js';
import { AppError, asyncHandler, queryBuilder, paginationBuilder } from '../utils/appError.js';

// @desc    Get all posts
// @route   GET /api/posts
// @access  Public
export const getAllPosts = asyncHandler(async (req, res, next) => {
  const page = req.query.page ? parseInt(req.query.page) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit) : 10;

  let query = Post.find({ published: true }).populate('author', 'name email profile.avatar').populate('comments.user', 'name profile.avatar');

  // Apply filters if provided
  if (req.query.tags) {
    query = query.where('tags').in(req.query.tags.split(','));
  }

  if (req.query.search) {
    query = query.where('title').regex(new RegExp(req.query.search, 'i')).or([{ content: new RegExp(req.query.search, 'i') }]);
  }

  // Get total count before pagination
  const total = await Post.countDocuments(query.getFilter());
  const pages = Math.ceil(total / limit);

  const posts = await query.sort('-createdAt').skip((page - 1) * limit).limit(limit);

  res.status(200).json({
    success: true,
    page,
    limit,
    pages,
    total,
    posts,
  });
});

// @desc    Get single post by ID
// @route   GET /api/posts/:id
// @access  Public
export const getPostById = asyncHandler(async (req, res, next) => {
  const post = await Post.findById(req.params.id)
    .populate('author', 'name email profile.avatar')
    .populate('likes', 'name profile.avatar')
    .populate('comments.user', 'name profile.avatar');

  if (!post) {
    return next(new AppError('Post not found', 404));
  }

  // Increment views
  post.views += 1;
  await post.save();

  res.status(200).json({
    success: true,
    post,
  });
});

// @desc    Create new post
// @route   POST /api/posts
// @access  Private
export const createPost = asyncHandler(async (req, res, next) => {
  req.body.author = req.user._id;

  const post = await Post.create(req.body);
  await post.populate('author', 'name email profile.avatar');

  res.status(201).json({
    success: true,
    post,
  });
});

// @desc    Update post
// @route   PUT /api/posts/:id
// @access  Private
export const updatePost = asyncHandler(async (req, res, next) => {
  let post = await Post.findById(req.params.id);

  if (!post) {
    return next(new AppError('Post not found', 404));
  }

  // Check authorization
  if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return next(new AppError('Not authorized to update this post', 403));
  }

  // Update allowed fields
  const allowedUpdates = ['title', 'content', 'description', 'tags', 'published'];
  allowedUpdates.forEach((field) => {
    if (req.body[field] !== undefined) {
      post[field] = req.body[field];
    }
  });

  await post.save();

  res.status(200).json({
    success: true,
    post,
  });
});

// @desc    Delete post
// @route   DELETE /api/posts/:id
// @access  Private
export const deletePost = asyncHandler(async (req, res, next) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    return next(new AppError('Post not found', 404));
  }

  // Check authorization
  if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return next(new AppError('Not authorized to delete this post', 403));
  }

  await Post.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Post deleted successfully',
  });
});

// @desc    Get user's posts
// @route   GET /api/posts/user/:userId
// @access  Public
export const getUserPosts = asyncHandler(async (req, res, next) => {
  const page = req.query.page ? parseInt(req.query.page) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit) : 10;

  const query = { author: req.params.userId };

  // If not the user's own posts, only show published
  if (req.params.userId !== req.user?._id.toString()) {
    query.published = true;
  }

  const total = await Post.countDocuments(query);
  const pages = Math.ceil(total / limit);

  const posts = await Post.find(query)
    .populate('author', 'name email profile.avatar')
    .sort('-createdAt')
    .skip((page - 1) * limit)
    .limit(limit);

  res.status(200).json({
    success: true,
    page,
    limit,
    pages,
    total,
    posts,
  });
});

// @desc    Like a post
// @route   POST /api/posts/:id/like
// @access  Private
export const likePost = asyncHandler(async (req, res, next) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    return next(new AppError('Post not found', 404));
  }

  const userId = req.user._id;
  const isLiked = post.likes.includes(userId);

  if (isLiked) {
    post.likes.pull(userId);
  } else {
    post.likes.push(userId);
  }

  await post.save();

  res.status(200).json({
    success: true,
    liked: !isLiked,
    likes: post.likes.length,
  });
});

// @desc    Add comment to post
// @route   POST /api/posts/:id/comments
// @access  Private
export const addComment = asyncHandler(async (req, res, next) => {
  const { text } = req.body;

  if (!text || text.trim().length === 0) {
    return next(new AppError('Comment text is required', 400));
  }

  const post = await Post.findById(req.params.id);

  if (!post) {
    return next(new AppError('Post not found', 404));
  }

  const comment = {
    user: req.user._id,
    text,
    createdAt: new Date(),
  };

  post.comments.push(comment);
  await post.save();
  await post.populate('comments.user', 'name profile.avatar');

  res.status(201).json({
    success: true,
    comments: post.comments,
  });
});

// @desc    Delete comment from post
// @route   DELETE /api/posts/:id/comments/:commentId
// @access  Private
export const deleteComment = asyncHandler(async (req, res, next) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    return next(new AppError('Post not found', 404));
  }

  const comment = post.comments.id(req.params.commentId);

  if (!comment) {
    return next(new AppError('Comment not found', 404));
  }

  // Check authorization
  if (comment.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return next(new AppError('Not authorized to delete this comment', 403));
  }

  post.comments.id(req.params.commentId).deleteOne();
  await post.save();

  res.status(200).json({
    success: true,
    message: 'Comment deleted successfully',
  });
});
