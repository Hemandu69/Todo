const todosRepository = require('../services/todosRepository');

function list(req, res) {
  const todos = todosRepository.readAll();
  return res.json({ todos });
}

function create(req, res) {
  const { title, completed } = req.body || {};
  const trimmedTitle = typeof title === 'string' ? title.trim() : '';

  if (!trimmedTitle) {
    return res.status(400).json({ message: 'title is required' });
  }

  const todo = todosRepository.append({ title: trimmedTitle, completed: Boolean(completed) });
  return res.status(201).json({ todo });
}

function patch(req, res) {
  const { id } = req.params;
  const patchBody = req.body || {};

  const nextPatch = {};
  if (typeof patchBody.title === 'string') {
    const trimmed = patchBody.title.trim();
    if (!trimmed) return res.status(400).json({ message: 'title cannot be empty' });
    nextPatch.title = trimmed;
  }
  if (typeof patchBody.completed === 'boolean') {
    nextPatch.completed = patchBody.completed;
  }

  if (Object.keys(nextPatch).length === 0) {
    return res.status(400).json({ message: 'Provide title and/or completed' });
  }

  const updated = todosRepository.update(id, nextPatch);
  if (!updated) return res.status(404).json({ message: 'Todo not found' });

  return res.json({ todo: updated });
}

function remove(req, res) {
  const { id } = req.params;
  const ok = todosRepository.remove(id);
  if (!ok) return res.status(404).json({ message: 'Todo not found' });
  return res.json({ success: true });
}

module.exports = {
  list,
  create,
  patch,
  remove,
};

