import { useEffect, useState } from 'react'
import axios from 'axios'

import TodoForm from './TodoForm'
import TodoList from './TodoList'
import './App.css'

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
})

export default function App() {
  const [tasks, setTasks] = useState([])

  const [editingId, setEditingId] = useState(null)
  const [editingDraft, setEditingDraft] = useState('')

  async function loadTodos() {
    const res = await api.get('/todos')
    const { todos } = res.data

    setTasks(
      todos.map((t) => ({
        id: t._id,
        title: t.title,
        completed: t.completed,
      })),
    )
  }

  useEffect(() => {
    loadTodos().catch((e) => {
      // eslint-disable-next-line no-console
      console.error(e)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleAddTask(title) {
    await api.post('/todos', { title, completed: false })
    await loadTodos()
  }

  async function handleToggleCompleted(id) {
    const task = tasks.find((t) => t.id === id)
    if (!task) return

    await api.patch(`/todos/${id}`, { completed: !task.completed })
    await loadTodos()
  }

  function handleStartEdit(id, currentTitle) {
    setEditingId(id)
    setEditingDraft(currentTitle)
  }

  function handleCancelEdit() {
    setEditingId(null)
    setEditingDraft('')
  }

  function handleChangeDraft(next) {
    setEditingDraft(next)
  }

  async function handleSaveEdit(nextTitle) {
    if (!editingId) return
    const trimmed = nextTitle.trim()
    if (!trimmed) return

    await api.patch(`/todos/${editingId}`, { title: trimmed })
    await loadTodos()

    setEditingId(null)
    setEditingDraft('')
  }

  async function handleDelete(id) {
    await api.delete(`/todos/${id}`)
    await loadTodos()
    if (editingId === id) handleCancelEdit()
  }

  return (
    <div className="min-h-dvh bg-slate-50">
      <main className="mx-auto flex min-h-dvh max-w-2xl items-center px-4 py-10">
        <section className="w-full rounded-2xl bg-white p-5 shadow-lg ring-1 ring-slate-200 sm:p-7">
          <header className="mb-5">
            <h1 className="text-center text-2xl font-bold text-slate-900">Todo App</h1>
          </header>

          <div className="mb-5">
            <TodoForm onAdd={handleAddTask} />
          </div>

          <TodoList
            tasks={tasks}
            editingId={editingId}
            editingDraft={editingDraft}
            onStartEdit={handleStartEdit}
            onCancelEdit={handleCancelEdit}
            onChangeDraft={handleChangeDraft}
            onSaveEdit={handleSaveEdit}
            onToggleCompleted={handleToggleCompleted}
            onDelete={handleDelete}
          />

          <footer className="mt-6 text-center text-xs text-slate-400">Anything in mind</footer>
        </section>
      </main>
    </div>
  )
}


