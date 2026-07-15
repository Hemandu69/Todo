const express = require('express');
const cors = require('cors');

const todosRouter = require('../routes/todos');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/todos', todosRouter);

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`API server running on port ${port}`);
});

