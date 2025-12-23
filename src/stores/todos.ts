import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export interface Todo {
  id: number
  text: string
  done: boolean
}

export const useTodosStore = defineStore('todos', () => {
  // states
  const todos = ref<Todo[]>([])

  // load saved todos
  const saved = localStorage.getItem('todos')
  if (saved) {
    try {
      todos.value = JSON.parse(saved)
    } catch (error) {
      todos.value = []
    }
  }

  // action: add
  function addTodo(text: string): void {
    todos.value.push({
      text: text,
      done: false,
      id: Date.now(),
    })
  }

  // action: toggle done
  function toggleTodo(id: number): void {
    const todo = todos.value.find((t) => t.id === id)
    if (todo) todo.done = !todo.done
  }

  // action: delete
  function deleteTodo(id: number): void {
    todos.value = todos.value.filter((t) => t.id !== id)
  }

  // action: update
  function updateTodo(id: number, text: string): void {
    const todo = todos.value.find((t) => t.id === id)
    if (todo) todo.text = text
  }

  // persistance
  watch(
    todos,
    (value) => {
      localStorage.setItem('todos', JSON.stringify(value))
    },
    { deep: true },
  )

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
  }
})
