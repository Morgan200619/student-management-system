export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  console.error(error);
  if (error.code === '23505') {
    const field = error.constraint?.includes('email') ? 'email'
      : error.constraint?.includes('contact') ? 'contact number' : 'student ID';
    return res.status(409).json({ message: `That ${field} is already registered.` });
  }
  if (error.code === '22P02' || error.code === '22007' || error.code === '22008') {
    return res.status(400).json({ message: 'Invalid data type or date value.' });
  }
  res.status(500).json({ message: 'An unexpected server error occurred.' });
}
