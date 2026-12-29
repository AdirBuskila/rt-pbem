import express from 'express';

const app = express();

// Use PORT from .env if it is set, otherwise 3000.
const port = process.env.PORT || 3000;

// Lets routes read JSON sent in a request body (needed for POST requests later).
app.use(express.json());

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello Bus Project' });
});

app.listen(port, (error) => {
  if (error) throw error;
  console.log(`Server running at http://localhost:${port}`);
});
