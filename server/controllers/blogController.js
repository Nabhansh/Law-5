const db = require('../db/database');

// GET /api/blog — all published posts
const getBlogPosts = (req, res) => {
  const { category } = req.query;
  const query = { published: true };
  if (category) query.category = category;
  db.blogPosts.find(query).sort({ createdAt: -1 }).exec((err, docs) => {
    if (err) return res.status(500).json({ success: false, message: 'DB error.' });
    // Don't send full content in listing
    const posts = docs.map(({ content, ...rest }) => rest);
    res.json({ success: true, posts });
  });
};

// GET /api/blog/:slug — single post with content
const getBlogPost = (req, res) => {
  const { slug } = req.params;
  db.blogPosts.findOne({ slug, published: true }, (err, doc) => {
    if (err) return res.status(500).json({ success: false, message: 'DB error.' });
    if (!doc) return res.status(404).json({ success: false, message: 'Post not found.' });
    res.json({ success: true, post: doc });
  });
};

module.exports = { getBlogPosts, getBlogPost };
