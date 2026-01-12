"use client";

import { useState } from "react";
import { api } from "~/trpc/react";

export default function HomePage() {
  const [title, setTitle] = useState("");
  const todos = api.todo.all.useQuery();
  const addTodo = api.todo.add.useMutation({
    onSuccess: () => {
      setTitle("");
      todos.refetch();
    },
  });
  const deleteTodo = api.todo.delete.useMutation({
    onSuccess: () => todos.refetch(),
  });

  return (
    <main className="flex flex-col items-center py-16">
      {/* batasi max width biar tidak terlalu sempit/tidak full */}
      <div className="w-full max-w-2xl px-4">
        <h1 className="text-4xl font-bold mb-6 text-center">📌 Todo App (CRUD)</h1>

        {/* Form */}
        <form
          className="flex gap-2 mb-6 justify-center"
          onSubmit={(e) => {
            e.preventDefault();
            if (!title.trim()) return;
            addTodo.mutate({ title });
          }}
        >
          <input
            className="border border-gray-600 rounded px-3 py-2 bg-black/30 w-full"
            placeholder="Tambah todo..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
            type="submit"
          >
            Add
          </button>
        </form>

        {/* List */}
        <ul className="space-y-2">
          {todos.data?.length === 0 && (
            <li className="text-gray-300 text-center">Belum ada data</li>
          )}

          {todos.data?.map((t) => (
            <li
              key={t.id}
              className="flex justify-between items-center bg-black/30 px-4 py-2 rounded"
            >
              <span className={t.done ? "line-through text-gray-500" : ""}>
                {t.title}
              </span>

              <button
                onClick={() => deleteTodo.mutate({ id: t.id })}
                className="text-red-400 hover:text-red-300"
              >
                ❌
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}