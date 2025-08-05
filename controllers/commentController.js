const db = require('../db');

exports.createComment = (req, res) => {
  const { post_id, user_id, comment } = req.body;
  db.query('INSERT INTO comments (post_id, user_id, comment) VALUES (?, ?, ?)', [post_id, user_id, comment], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Comment added' });
  });
};

exports.getComments = (req, res) => {
  db.query('SELECT * FROM comments', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.getComment = (req, res) => {
  db.query('SELECT * FROM comments WHERE comment_id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Comment not found' });
    res.json(results[0]);
  });
};

exports.updateComment = (req, res) => {
  const { comment } = req.body;
  db.query('UPDATE comments SET comment=? WHERE comment_id=?', [comment, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Comment updated' });
  });
};

exports.deleteComment = (req, res) => {
  db.query('DELETE FROM comments WHERE comment_id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Comment deleted' });
  });
};