const fs = require('node:fs');
const path = require('node:path');

function getDataFilePath() {
  return path.join(__dirname, '..', 'data', 'todos.json');
}

function readStore() {
  const filePath = getDataFilePath();
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.todos)) {
      return { todos: [] };
    }
    return parsed;
  } catch (err) {
    // If file doesn't exist/can't be read, return empty store.
    return { todos: [] };
  }
}

function writeStore(store) {
  const filePath = getDataFilePath();
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(store, null, 2), 'utf8');
}

function generateId() {
  // No external deps: sufficiently unique for local dev.
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

function readAll() {
  const store = readStore();
  return store.todos;
}

function append(todoInput) {
  const store = readStore();
  const now = new Date().toISOString();

  const todo = {
    _id: generateId(),
    title: todoInput.title,
    completed: Boolean(todoInput.completed),
    createdAt: now,
    updatedAt: now,
  };

  store.todos.push(todo);
  writeStore(store);
  return todo;
}

function update(id, patch) {
  const store = readStore();
  const idx = store.todos.findIndex((t) => t._id === id);
  if (idx === -1) return null;

  const existing = store.todos[idx];
  const now = new Date().toISOString();

  const updated = {
    ...existing,
    ...(typeof patch.title === 'string' ? { title: patch.title } : null),
    ...(typeof patch.completed === 'boolean' ? { completed: patch.completed } : null),
    updatedAt: now,
  };

  store.todos[idx] = updated;
  writeStore(store);
  return updated;
}

function remove(id) {
  const store = readStore();
  const before = store.todos.length;
  store.todos = store.todos.filter((t) => t._id !== id);
  const after = store.todos.length;

  if (before === after) return false;
  writeStore(store);
  return true;
}

module.exports = {
  readAll,
  append,
  update,
  remove,
};

