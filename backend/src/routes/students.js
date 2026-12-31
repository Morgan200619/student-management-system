import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { pool } from '../config/db.js';
import { studentRules, studentIdParam } from '../validators/studentValidators.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();
const uploadDir = path.resolve('uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 3 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) {
      return cb(new Error('Profile picture must be JPG, PNG or WEBP.'));
    }
    cb(null, true);
  }
});

const fields = `id, first_name, last_name, student_id, email,
  TO_CHAR(date_of_birth, 'YYYY-MM-DD') AS date_of_birth,
  contact_number, TO_CHAR(enrollment_date, 'YYYY-MM-DD') AS enrollment_date,
  profile_picture, status, created_at, updated_at`;

router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
    const offset = (page - 1) * limit;
    const search = String(req.query.search || '').trim();
    const status = String(req.query.status || '').trim();
    const allowedSort = ['first_name', 'last_name', 'student_id', 'enrollment_date', 'created_at'];
    const sortBy = allowedSort.includes(req.query.sortBy) ? req.query.sortBy : 'created_at';
    const order = String(req.query.order).toLowerCase() === 'asc' ? 'ASC' : 'DESC';

    const conditions = [];
    const values = [];
    if (search) {
      values.push(`%${search}%`);
      conditions.push(`(first_name ILIKE $${values.length} OR last_name ILIKE $${values.length} OR student_id ILIKE $${values.length})`);
    }
    if (['Active', 'Inactive', 'Graduated'].includes(status)) {
      values.push(status);
      conditions.push(`status = $${values.length}`);
    }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const countResult = await pool.query(`SELECT COUNT(*)::int AS total FROM students ${where}`, values);
    const dataValues = [...values, limit, offset];
    const result = await pool.query(
      `SELECT ${fields} FROM students ${where} ORDER BY ${sortBy} ${order} LIMIT $${values.length + 1} OFFSET $${values.length + 2}`,
      dataValues
    );
    const total = countResult.rows[0].total;
    res.json({ data: result.rows, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } });
  } catch (error) { next(error); }
});

router.get('/search', async (req, res, next) => {
  try {
    const term = String(req.query.q || '').trim();
    const result = await pool.query(
      `SELECT ${fields} FROM students
       WHERE first_name ILIKE $1 OR last_name ILIKE $1 OR student_id ILIKE $1
       ORDER BY last_name ASC LIMIT 100`, [`%${term}%`]
    );
    res.json({ data: result.rows });
  } catch (error) { next(error); }
});

router.get('/:id', studentIdParam, validateRequest, async (req, res, next) => {
  try {
    const result = await pool.query(`SELECT ${fields} FROM students WHERE id = $1`, [req.params.id]);
    if (!result.rowCount) return res.status(404).json({ message: 'Student not found.' });
    res.json({ data: result.rows[0] });
  } catch (error) { next(error); }
});

router.post('/', upload.single('profile_picture'), studentRules, validateRequest, async (req, res, next) => {
  try {
    const { first_name, last_name, student_id, email, date_of_birth, contact_number, enrollment_date, status } = req.body;
    const picture = req.file ? `/uploads/${req.file.filename}` : null;
    const result = await pool.query(
      `INSERT INTO students
       (first_name,last_name,student_id,email,date_of_birth,contact_number,enrollment_date,profile_picture,status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING ${fields}`,
      [first_name, last_name, student_id, email, date_of_birth, contact_number, enrollment_date, picture, status || 'Active']
    );
    res.status(201).json({ message: 'Student created successfully.', data: result.rows[0] });
  } catch (error) { next(error); }
});

router.put('/:id', studentIdParam, upload.single('profile_picture'), studentRules, validateRequest, async (req, res, next) => {
  try {
    const { first_name, last_name, student_id, email, date_of_birth, contact_number, enrollment_date, status } = req.body;
    const picture = req.file ? `/uploads/${req.file.filename}` : req.body.existing_picture || null;
    const result = await pool.query(
      `UPDATE students SET first_name=$1,last_name=$2,student_id=$3,email=$4,date_of_birth=$5,
       contact_number=$6,enrollment_date=$7,profile_picture=$8,status=$9,updated_at=NOW()
       WHERE id=$10 RETURNING ${fields}`,
      [first_name,last_name,student_id,email,date_of_birth,contact_number,enrollment_date,picture,status || 'Active',req.params.id]
    );
    if (!result.rowCount) return res.status(404).json({ message: 'Student not found.' });
    res.json({ message: 'Student updated successfully.', data: result.rows[0] });
  } catch (error) { next(error); }
});

router.delete('/:id', studentIdParam, validateRequest, async (req, res, next) => {
  try {
    const result = await pool.query('DELETE FROM students WHERE id=$1 RETURNING id', [req.params.id]);
    if (!result.rowCount) return res.status(404).json({ message: 'Student not found.' });
    res.json({ message: 'Student deleted successfully.' });
  } catch (error) { next(error); }
});

export default router;
