import { Router } from 'express';
import pool from '../db/pool.js';

const router = Router();

router.get('/', async (req, res) => {
  const { search, format, sort } = req.query;
  const filters = [];
  const values = [];

  if (search) {
    filters.push('(title LIKE ? OR artist LIKE ? OR genre LIKE ? OR label LIKE ?)');
    const keyword = `%${search}%`;
    values.push(keyword, keyword, keyword, keyword);
  }

  if (format) {
    filters.push('format = ?');
    values.push(format);
  }

  let orderBy = 'created_at DESC';
  if (sort === 'price_asc') orderBy = 'price ASC';
  if (sort === 'price_desc') orderBy = 'price DESC';
  if (sort === 'newest') orderBy = 'release_year DESC';

  const whereClause = filters.length ? `WHERE ${filters.join(' AND ')}` : '';
  const sql = `SELECT id, title, artist, format, genre, price, release_year, condition_grade, cover_url, label, catalog_number FROM products ${whereClause} ORDER BY ${orderBy} LIMIT 50`;

  try {
    const [rows] = await pool.query(sql, values);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: '상품 목록을 불러오지 못했습니다.', detail: error.message });
  }
});

router.get('/:id', async (req, res) => {
  const productId = Number(req.params.id);
  if (Number.isNaN(productId)) {
    res.status(400).json({ message: '잘못된 상품 ID입니다.' });
    return;
  }

  const sql = 'SELECT * FROM products WHERE id = ? LIMIT 1';

  try {
    const [rows] = await pool.query(sql, [productId]);
    if (!rows.length) {
      res.status(404).json({ message: '상품을 찾을 수 없습니다.' });
      return;
    }

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: '상품 정보를 불러오지 못했습니다.', detail: error.message });
  }
});

export default router;
