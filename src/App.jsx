import { useState } from 'react'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (event) => {
    event.preventDefault()

    const form = event.currentTarget
    const todo = form.elements.todo.value

    if (!todo.trim()) return

    setTodos([...todos, todo])
    form.reset()
  }

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, todoIndex) => todoIndex !== index))
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-12">
      <div className="mx-auto max-w-md rounded-lg bg-white p-6 shadow">
        <h1 className="mb-4 text-2xl font-bold">Todo List</h1>

        <form onSubmit={addTodo} className="mb-4 flex gap-2">
          <input
            name="todo"
            type="text"
            placeholder="Enter a task"
            className="flex-1 rounded border px-3 py-2"
          />
          <button
            type="submit"
            className="rounded bg-blue-500 px-4 py-2 text-white"
          >
            Add
          </button>
        </form>

        <ul className="space-y-2">
          {todos.map((todo, index) => (
            <li
              key={index}
              className="flex items-center justify-between rounded border p-2"
            >
              <span>{todo}</span>
              <button
                type="button"
                onClick={() => deleteTodo(index)}
                className="text-red-500"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}

export default App
