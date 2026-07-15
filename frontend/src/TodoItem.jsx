import { useEffect, useRef, useState } from 'react'

export default function TodoItem({
  task,
  isEditing,
  editingDraft,
  onStartEdit,
  onCancelEdit,
  onChangeDraft,
  onSaveEdit,
  onToggleCompleted,
  onDelete,
}) {
  const inputRef = useRef(null)
  const [localDraft, setLocalDraft] = useState(editingDraft ?? '')

  useEffect(() => {
    if (isEditing) setLocalDraft(editingDraft ?? '')
  }, [isEditing, editingDraft])

  useEffect(() => {
    if (!isEditing) return
    inputRef.current?.focus()
    inputRef.current?.select?.()
  }, [isEditing])

  function handleDraftChange(next) {
    setLocalDraft(next)
    onChangeDraft(next)
  }

  function handleSave() {
    const trimmed = localDraft.trim()
    if (!trimmed) return
    onSaveEdit(trimmed)
  }

  function handleKeyDown(e) {
    if (!isEditing) return
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSave()
    }
    if (e.key === 'Escape') {
      e.preventDefault()
      onCancelEdit()
    }
  }

  return (
    <li className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <div className="flex min-w-0 items-start gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleCompleted(task.id)}
          className="mt-1 h-5 w-5 accent-slate-900"
          aria-label={`Mark ${task.title} as completed`}
          disabled={isEditing}
        />

        <div className="min-w-0">
          {!isEditing ? (
            <div
              className={
                task.completed
                  ? 'text-slate-500 line-through'
                  : 'text-slate-900'
              }
            >
              <span className={task.completed ? 'opacity-80' : ''}>
                {task.title}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                value={localDraft}
                onChange={(e) => handleDraftChange(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                aria-label="Edit task title"
              />
            </div>
          )}
        </div>
      </div>

      {!isEditing ? (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onStartEdit(task.id, task.title)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-900 shadow-sm transition hover:bg-slate-50 active:bg-slate-100"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700 shadow-sm transition hover:bg-rose-100 active:bg-rose-200"
            aria-label={`Delete ${task.title}`}
          >
            Delete
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800 active:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            Save
          </button>
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-900 shadow-sm transition hover:bg-slate-50"
          >
            Cancel
          </button>
        </div>
      )}
    </li>
  )
}

