const express = require('express');
const Blog = require('../models/Blog');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const cloudinary = require('../config/cloudinary');
const { parsePaging, validateObjectId } = require('../utils/query');

const router = express.Router();
router.param('id', validateObjectId);

// Helper: upload buffer to Cloudinary using a stream
const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'blog-images',
        resource_type: 'image',
        transformation: [
          { width: 1200, height: 630, crop: 'limit', quality: 'auto', format: 'auto' }
        ]
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    stream.end(fileBuffer);
  });
};

// Helper: delete image from Cloudinary
const deleteFromCloudinary = async (publicId) => {
  if (!publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error('Cloudinary delete error:', error.message);
  }
};

// Helper: parse tags from form data (JSON string array or comma-separated)
const parseTags = (tagsInput) => {
  if (!tagsInput) return [];
  if (Array.isArray(tagsInput)) return tagsInput.map(t => t.trim()).filter(Boolean);
  try {
    const parsed = JSON.parse(tagsInput);
    if (Array.isArray(parsed)) return parsed.map(t => t.trim()).filter(Boolean);
  } catch {
    // Not JSON, treat as comma-separated
  }
  return tagsInput.split(',').map(t => t.trim()).filter(Boolean);
};

// Helper: generate slug from title
const generateSlug = (title) => {
  if (!title) return '';
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
};

// @route   GET /api/blogs
// @desc    Get all published blogs (Public)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, tag } = req.query;
    const { limit } = parsePaging(req.query, { defaultLimit: 50, max: 50 });

    const filter = { isPublished: true };
    if (category && category !== 'all') {
      filter.category = String(category);
    }
    if (tag) {
      filter.tags = String(tag);
    }

    // List cards never show the body, so leave the (large) content field out
    const blogs = await Blog.find(filter)
      .select('-content')
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    res.json({ success: true, blogs });
  } catch (error) {
    console.error('Get Blogs Error:', error);
    res.status(500).json({ message: 'Failed to fetch blogs' });
  }
});

// @route   GET /api/blogs/admin
// @desc    Get all blogs (including unpublished) for admin
// @access  Private
router.get('/admin', protect, async (req, res) => {
  try {
    const blogs = await Blog.find()
      .sort({ createdAt: -1 });

    res.json({ success: true, blogs });
  } catch (error) {
    console.error('Get Admin Blogs Error:', error);
    res.status(500).json({ message: 'Failed to fetch blogs' });
  }
});

// @route   GET /api/blogs/slug/:slug
// @desc    Get single blog by slug
// @access  Public
router.get('/slug/:slug', async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: String(req.params.slug), isPublished: true });

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    res.json({ success: true, blog });
  } catch (error) {
    console.error('Get Blog by Slug Error:', error);
    res.status(500).json({ message: 'Failed to fetch blog' });
  }
});

// @route   GET /api/blogs/:id
// @desc    Get single published blog (drafts are only visible via /admin)
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findOne({ _id: req.params.id, isPublished: true });

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    res.json({ success: true, blog });
  } catch (error) {
    console.error('Get Blog Error:', error);
    res.status(500).json({ message: 'Failed to fetch blog' });
  }
});

// @route   POST /api/blogs
// @desc    Create a new blog
// @access  Private (Admin only)
router.post('/', protect, upload.single('image'), async (req, res) => {
  try {
    const { title, excerpt, content, category, author, isPublished, slug, metaTitle, metaDescription, altTag } = req.body;
    const tags = parseTags(req.body.tags);

    // Validate required fields
    if (!title || !excerpt || !content) {
      return res.status(400).json({ message: 'Title, excerpt, and content are required' });
    }

    // Handle image
    let imageData = {
      url: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800',
      publicId: null
    };

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);
      imageData = { url: result.secure_url, publicId: result.public_id };
    }

    const blog = await Blog.create({
      title,
      excerpt,
      content,
      category: category || 'General',
      tags,
      author: author || 'Admin',
      image: imageData,
      altTag: altTag || '',
      slug: slug || generateSlug(title),
      metaTitle: metaTitle || '',
      metaDescription: metaDescription || '',
      isPublished: isPublished !== 'false' && isPublished !== false
    });

    res.status(201).json({
      success: true,
      message: 'Blog created successfully',
      blog
    });
  } catch (error) {
    console.error('Create Blog Error:', error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'A blog with this slug already exists. Please use a different title or slug.' });
    }
    res.status(500).json({ message: 'Failed to create blog' });
  }
});

// @route   PUT /api/blogs/:id
// @desc    Update a blog
// @access  Private (Admin only)
router.put('/:id', protect, upload.single('image'), async (req, res) => {
  try {
    const existingBlog = await Blog.findById(req.params.id);
    if (!existingBlog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    const { title, excerpt, content, category, author, isPublished, slug, metaTitle, metaDescription, altTag } = req.body;
    const tags = parseTags(req.body.tags);

    const updateData = {
      title,
      excerpt,
      content,
      category,
      tags,
      author,
      altTag: altTag || '',
      slug: slug || generateSlug(title),
      metaTitle: metaTitle || '',
      metaDescription: metaDescription || '',
      isPublished: isPublished !== 'false' && isPublished !== false,
    };

    // Handle image update: upload the new image first
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);
      updateData.image = { url: result.secure_url, publicId: result.public_id };
    }
    // If no file provided, image stays unchanged

    let blog;
    try {
      blog = await Blog.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true, runValidators: true }
      );
    } catch (dbError) {
      // DB update failed: remove the just-uploaded image so it isn't orphaned
      if (updateData.image) await deleteFromCloudinary(updateData.image.publicId);
      throw dbError;
    }

    // Only delete the old image once the blog points at the new one
    const oldPublicId = existingBlog.image?.publicId;
    if (updateData.image && oldPublicId) {
      await deleteFromCloudinary(oldPublicId);
    }

    res.json({
      success: true,
      message: 'Blog updated successfully',
      blog
    });
  } catch (error) {
    console.error('Update Blog Error:', error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'A blog with this slug already exists. Please use a different slug.' });
    }
    res.status(500).json({ message: 'Failed to update blog' });
  }
});

// @route   DELETE /api/blogs/:id
// @desc    Delete a blog
// @access  Private (Admin only)
router.delete('/:id', protect, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    // Delete Cloudinary image if it has a publicId
    const publicId = blog.image?.publicId;
    if (publicId) {
      await deleteFromCloudinary(publicId);
    }

    await Blog.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Blog deleted successfully'
    });
  } catch (error) {
    console.error('Delete Blog Error:', error);
    res.status(500).json({ message: 'Failed to delete blog' });
  }
});

module.exports = router;
