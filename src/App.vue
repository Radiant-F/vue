<script setup lang="ts">
import { ref, watch } from 'vue'

// todo domain model
interface Todo {
  id: number
  text: string
  done: boolean
}

// reactive state
const newTodo = ref<string>('')
const todos = ref<Todo[]>([])

// load saved todos if any
const saved = localStorage.getItem('todos')
if (saved) todos.value = JSON.parse(saved)

// action add
function addTodo() {
  if (!newTodo.value.trim()) return

  const todo: Todo = {
    id: Date.now(),
    done: false,
    text: newTodo.value,
  }

  todos.value.push(todo)
  newTodo.value = ''
}

// action done toggle
function toggleTodo(id: number): void {
  const todo = todos.value.find((t) => t.id === id)
  if (todo) todo.done = !todo.done
}

// action delete
function deleteTodo(id: number): void {
  todos.value = todos.value.filter((t) => t.id !== id)
}

// action update
const updateId = ref<number | null>(null)
const newText = ref<string>('')
function cancelUpdate(): void {
  updateId.value = null
  newText.value = ''
}
function startUpdate(todo: Todo): void {
  updateId.value = todo.id
  newText.value = todo.text
}
function updateTodo(): void {
  if (!newText.value.trim() || updateId.value === null) return

  const todo = todos.value.find((t) => t.id === updateId.value)
  if (todo) {
    todo.text = newText.value
  }

  cancelUpdate()
}

// persist changes
watch(
  todos,
  (val: Todo[]) => {
    localStorage.setItem('todos', JSON.stringify(val))
  },
  { deep: true },
)
</script>

<template>
  <main class="container">
    <h1>✨ Todo List</h1>

    <form @submit.prevent="addTodo">
      <input v-model="newTodo" placeholder="What shall we do today?" />
      <button type="submit">Add</button>
    </form>

    <div v-for="(todo, index) in todos" :key="todo.id">
      <!-- Normal View -->
      <template v-if="updateId !== todo.id">
        <h2 :class="{ done: todo.done }">{{ index + 1 }}. {{ todo.text }}</h2>

        <div>
          <button @click="toggleTodo(todo.id)">Mark</button>

          <button @click="startUpdate(todo)" :disabled="todo.done">Update</button>
          <!-- Optionally, directly call JavaScript expression: -->
          <!-- <button @click="((updateId = todo.id), (newText = todo.text))" :disabled="todo.done">
            Update
          </button> -->
          <!-- Or -->
          <!-- <button
            @click="
              () => {
                updateId = todo.id
                newText = todo.text
              }
            "
            :disabled="todo.done"
          >
            Update
          </button> -->
          <button @click="deleteTodo(todo.id)">Delete</button>
        </div>
      </template>

      <!-- Edit View -->
      <template v-else>
        <input v-model="newText" />

        <div>
          <button @click="updateTodo" :disabled="newText === ''">Save</button>
          <button @click="cancelUpdate">Cancel</button>
        </div>
      </template>
    </div>
  </main>
</template>

<style scoped>
.container {
  max-width: 400px;
  margin: 3rem auto;
  font-family: system-ui;
}

input {
  padding: 0.5rem;
  width: 70%;
}

button {
  padding: 0.5rem;
  margin-left: 0.5rem;
}

li {
  cursor: pointer;
  margin: 0.5rem 0;
}

.done {
  text-decoration: line-through;
  opacity: 0.6;
}
</style>
