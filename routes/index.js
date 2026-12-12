var express = require("express");
var router = express.Router();
const pool = require('../db');

/* GET home page. */
router.get("/", async function (req, res, next) {
  const searchTerm = typeof req.query.q === 'string' ? req.query.q.trim() : '';

  try {
    const sql = searchTerm
      ? 'SELECT id, "タイトル", "投稿日", "内容" FROM public."ブログ情報" WHERE "タイトル" ILIKE $1 OR "内容" ILIKE $1 ORDER BY "投稿日" DESC, id DESC'
      : 'SELECT id, "タイトル", "投稿日", "内容" FROM public."ブログ情報" ORDER BY "投稿日" DESC, id DESC';
    const params = searchTerm ? [`%${searchTerm}%`] : [];
    const result = await pool.query(sql, params);
    res.render("index", { blogs: result.rows, searchTerm, loadError: false });
  } catch (error) {
    console.error('Error fetching blog posts:', error.message);
    res.status(500).render("index", { blogs: [], searchTerm, loadError: true });
  }
});

module.exports = router;
