import { useState } from "react";

export default function TodoForm({ onAdd }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setTitle("");
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);

  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 sm:flex-row sm:items-center"
    >
      <input
        value={title}
        onChange={handleTitleChange}
        type="text"
        placeholder="what to do"
        className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:border-slate-400"
        aria-label="New task title"
      />
      <button
        type="submit"
        className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white shadow-sm transition hover:bg-slate-800 active:bg-slate-950 focus:outline-none"
      >
        Add Task
      </button>
    </form>
  );
}
