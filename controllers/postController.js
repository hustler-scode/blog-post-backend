const db = require('../db');

exports.createPost = (req, res) => {
  const { user_id, content, image_url } = req.body;
  db.query('INSERT INTO posts (user_id, content, image_url) VALUES (?, ?, ?)', [user_id, content, image_url], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Post created' });
  });
};

exports.getPosts = (req, res) => {
  db.query('SELECT * FROM posts', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.getPost = (req, res) => {
  db.query('SELECT * FROM posts WHERE post_id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Post not found' });
    res.json(results[0]);
  });
};

exports.updatePost = (req, res) => {
  const { content, image_url } = req.body;
  db.query('UPDATE posts SET content=?, image_url=? WHERE post_id=?', [content, image_url, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Post updated' });
  });
};

exports.deletePost = (req, res) => {
  db.query('SELECT * FROM comments WHERE post_id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length > 0) return res.status(400).json({ message: 'Cannot delete post with comments' });

    db.query('DELETE FROM posts WHERE post_id = ?', [req.params.id], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Post deleted' });
    });
  });
};
