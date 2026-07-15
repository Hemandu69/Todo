import TodoItem from './TodoItem'

export default function TodoList({
  tasks,
  editingId,
  editingDraft,
  onStartEdit,
  onCancelEdit,
  onChangeDraft,
  onSaveEdit,
  onToggleCompleted,
  onDelete,
}) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-8 text-center text-slate-500 shadow-sm">
        No tasks available
      </div>
    )
  }

  return (
    <ul className="flex flex-col gap-3">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          isEditing={task.id === editingId}
          editingDraft={editingDraft}
          onStartEdit={onStartEdit}
          onCancelEdit={onCancelEdit}
          onChangeDraft={onChangeDraft}
          onSaveEdit={onSaveEdit}
          onToggleCompleted={onToggleCompleted}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

