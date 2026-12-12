const express = require('express');
const router = express.Router();
const pool = require('../db');

// トップページに入力フォームがあるため、GET /create はトップへ戻す。
router.get('/', function (req, res) {
  res.redirect('/');
});

// POST /create: トップページのフォームから受け取った記事を保存する。
router.post('/', async function (req, res) {
  const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
  const date = typeof req.body.date === 'string' ? req.body.date : '';
  const content = typeof req.body.content === 'string' ? req.body.content.trim() : '';

  if (!title || !date || !content) {
    return res.status(400).send('タイトル、投稿日、内容を入力してください。');
  }

  try {
    await pool.query(
      'INSERT INTO public."ブログ情報" ("タイトル", "投稿日", "内容") VALUES ($1, $2, $3)',
      [title, date, content]
    );
    res.redirect(303, '/');
  } catch (error) {
    console.error('Error creating blog post:', error.message);
    res.status(500).send('ブログの保存に失敗しました。');
  }
});

module.exports = router;
